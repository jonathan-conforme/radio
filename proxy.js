const http = require("http");
const net = require("net");

const PORT = process.env.PORT || 3000;
const SHOUTCAST_HOST = "109.169.23.84";
const SHOUTCAST_PORT = 8836;

// Lista de navegadores escuchando en este momento
const listeners = new Set();
let upstreamClient = null;
let isConnecting = false;
let idleTimer = null;

function connectUpstream() {
  if (upstreamClient || isConnecting || listeners.size === 0) return;
  isConnecting = true;

  const client = net.connect(SHOUTCAST_PORT, SHOUTCAST_HOST, () => {
    isConnecting = false;
    upstreamClient = client;
    console.log(`[Upstream] Conectado a Shoutcast (${listeners.size} oyentes activos)`);

    client.write(
      "GET /; HTTP/1.0\r\n" +
      `Host: ${SHOUTCAST_HOST}:${SHOUTCAST_PORT}\r\n` +
      "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)\r\n" +
      "Referer: http://pedrocarbodecide.radio12345.com/\r\n" +
      "Icy-MetaData: 0\r\n\r\n"
    );
  });

  let headersStripped = false;
  let buffer = Buffer.alloc(0);

  client.on("data", (chunk) => {
    let audioChunk = chunk;

    if (!headersStripped) {
      buffer = Buffer.concat([buffer, chunk]);
      const headerEnd = buffer.indexOf("\r\n\r\n");
      if (headerEnd === -1) return;

      headersStripped = true;
      audioChunk = buffer.subarray(headerEnd + 4);
      buffer = null;
    }

    if (audioChunk.length > 0) {
      for (const res of listeners) {
        if (!res.writableEnded) {
          res.write(audioChunk);
        }
      }
    }
  });

  const cleanupUpstream = () => {
    isConnecting = false;
    upstreamClient = null;
    if (listeners.size > 0) {
      setTimeout(connectUpstream, 2000);
    }
  };

  client.on("end", cleanupUpstream);
  client.on("error", (err) => {
    console.error("[Upstream Error]:", err.message);
    client.destroy();
    cleanupUpstream();
  });
}

http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  // Ruta rápida de estado para monitoreo
  if (req.url === "/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({
      status: "online",
      oyentes_activos: listeners.size,
      conectado_a_cabina: Boolean(upstreamClient)
    }));
  }

  res.writeHead(200, {
    "Content-Type": "audio/mpeg",
    "Cache-Control": "no-cache, no-store",
    "Connection": "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });

  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }

  listeners.add(res);
  connectUpstream();

  req.on("close", () => {
    listeners.delete(res);
    if (listeners.size === 0 && upstreamClient) {
      // Espera 10s antes de desconectar por si el oyente solo recargó la página
      idleTimer = setTimeout(() => {
        if (listeners.size === 0 && upstreamClient) {
          console.log("[Upstream] Sin oyentes, cerrando conexión de ahorro.");
          upstreamClient.destroy();
          upstreamClient = null;
        }
      }, 10000);
    }
  });
}).listen(PORT, () => {
  console.log(`Servidor Broadcast TCP/HTTPS activo en puerto ${PORT}`);
});
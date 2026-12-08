const http = require("http");

const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const proxyReq = http.request(
    {
      hostname: "109.169.23.84",
      port: 8836,
      path: "/;",
      method: "GET",
      timeout: 8000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Referer": "http://pedrocarbodecide.radio12345.com/",
        "Icy-MetaData": "0",
      },
    },
    (proxyRes) => {
      console.log("Respuesta Shoutcast:", proxyRes.statusCode, proxyRes.headers);
      res.writeHead(200, {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-cache, no-store",
        "Access-Control-Allow-Origin": "*",
      });
      proxyRes.pipe(res);
    }
  );

  proxyReq.on("timeout", () => {
    proxyReq.destroy();
    console.error("Timeout conectando a 109.169.23.84:8836");
    res.writeHead(504, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Timeout: Listen2MyRadio bloqueó o no respondió a la IP de Render");
  });

  proxyReq.on("error", (err) => {
    console.error("Error de red Shoutcast:", err.code, err.message);
    res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Error de red (${err.code}): ${err.message}`);
  });

  proxyReq.end();
}).listen(PORT, () => {
  console.log(`Proxy HTTPS de radio activo en puerto ${PORT}`);
});
const http = require("http");
const net = require("net");

const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const client = net.connect(8836, "109.169.23.84", () => {
    client.write(
      "GET /; HTTP/1.0\r\n" +
      "Host: 109.169.23.84:8836\r\n" +
      "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)\r\n" +
      "Referer: http://pedrocarbodecide.radio12345.com/\r\n" +
      "Icy-MetaData: 0\r\n\r\n"
    );
  });

  let headersStripped = false;
  let buffer = Buffer.alloc(0);

  client.on("data", (chunk) => {
    if (!headersStripped) {
      buffer = Buffer.concat([buffer, chunk]);
      const headerEnd = buffer.indexOf("\r\n\r\n");
      if (headerEnd !== -1) {
        headersStripped = true;
        res.writeHead(200, {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "no-cache, no-store",
          "Access-Control-Allow-Origin": "*",
        });
        const audioData = buffer.subarray(headerEnd + 4);
        if (audioData.length > 0) res.write(audioData);
        buffer = null;
      }
    } else {
      res.write(chunk);
    }
  });

  client.on("end", () => res.end());
  client.on("error", (err) => {
    if (!res.headersSent) {
      res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Error TCP: " + err.message);
    } else {
      res.end();
    }
  });

  req.on("close", () => client.destroy());
}).listen(PORT, () => {
  console.log(`Túnel TCP de radio activo en puerto ${PORT}`);
});
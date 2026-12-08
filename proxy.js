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
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Referer": "http://pedrocarbodecide.radio12345.com/",
        "Icy-MetaData": "0",
      },
    },
    (proxyRes) => {
      res.writeHead(200, {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-cache, no-store",
        "Access-Control-Allow-Origin": "*",
      });
      proxyRes.pipe(res);
    }
  );

  proxyReq.on("error", () => {
    res.writeHead(502);
    res.end("Error conectando con el servidor de radio");
  });

  proxyReq.end();
}).listen(PORT, () => {
  console.log(`Proxy HTTPS de radio activo en puerto ${PORT}`);
});
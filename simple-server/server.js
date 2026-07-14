const http = require("http"); //import http module

const PORT = 3000; // setup server port

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain");
  res.statusCode = 200;
  res.end("Welcome to my Node server!");
});

// Initialize the server
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

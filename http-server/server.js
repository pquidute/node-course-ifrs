// modules importation
const http = require("http");
const { handleRequest } = require("./routes"); // import setup routes

const PORT = 3000; // setup server port

// SERVER INITIALIZATION
const server = http.createServer((req, res) => {
  handleRequest(req, res); // redirects requisitions to this function
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

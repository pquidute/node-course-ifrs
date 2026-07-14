// import functions from itemController
const {
  getItems,
  createItem,
  updateItem,
  deleteItem,
} = require("./controller/itemController");

function handleRequest(req, res) {
  res.setHeader("Content-Type", "application-json");
  const routeKey = `${req.method} ${req.url}`;

  switch (true) {
    case routeKey === "GET /api/items":
      getItems(req, res);
      break;

    case routeKey === "POST /api/item":
      createItem(req, res);
      break;

    case req.url.startsWith("/api/item/") && req.method === "PUT":
      updateItem(req, res);
      break;

    case req.url.startsWith("/api/item/") && req.method === "DELETE":
      deleteItem(req, res);
      break;

    default:
      res.statusCode = 404;
      res.end(JSON.stringify({ message: "Route not found" }));
      break;
  }
}
module.exports = { handleRequest };

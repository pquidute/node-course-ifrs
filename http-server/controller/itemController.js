// GET
function getItems(req, res) {
  // Mock data
  const items = [
    { id: 1, name: "Item A", price: 50.0 },
    { id: 2, name: "Item B", price: 30.0 },
  ];

  res.statusCode = 200;
  res.end(JSON.stringify(items));
}

// POST
function createItem(req, res) {
  let body = "";

  // Receive request body data in parts (chunks)
  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  // Process request body after building it
  req.on("end", () => {
    try {
      const newItem = JSON.parse(body); // Casts request body from JSON to Object
      newItem.id = Date.now(); // Simulates unique ID generation

      res.statusCode = 201;
      res.end(
        JSON.stringify({
          message: "Item created successfully!",
          item: newItem,
        }),
      );
    } catch (error) {
      res.statusCode = 400;
      res.end(JSON.stringify({ message: "Error on processing item!" }));
    }
  });
}

// PUT
function updateItem(req, res) {
  const id = req.url.split("/")[3]; // Extracts the ID from URL
  let body = "";

  // Receive request body data in parts (chunks)
  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  // Process request body after building it
  req.on("end", () => {
    try {
      const updatedItem = JSON.parse(body);
      updatedItem.id = parseInt(id, 10); // Ensure the ID is type Int

      res.statusCode = 200;
      res.end(
        JSON.stringify({
          message: "Item updated successfully!",
          item: updatedItem,
        }),
      );
    } catch (error) {
      res.statusCode = 400;
      res.end(JSON.stringify({ message: "Error on updating item!" }));
    }
  });
}

// DELETE
function deleteItem(req, res) {
  const id = req.url.split("/")[3]; // Extracts the ID from URL

  res.statusCode = 200;
  res.end(
    JSON.stringify({ message: `Item with ID:'${id}' successfully deleted!` }),
  );
}

module.exports = {
  getItems,
  createItem,
  updateItem,
  deleteItem,
};

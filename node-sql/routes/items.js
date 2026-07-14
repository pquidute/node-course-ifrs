const express = require("express");
const router = express.Router();
const connection = require("../config/db");

router.get("/", (req, res) => {
  connection.query("SELECT * FROM items", (err, results) => {
    if (err) {
      console.log(`Error querying items: ${err}`);
      return res.status(500).send("Error querying items");
    }
    if (results.length == 0) res.status(200).send("No items registered");
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { name, type } = req.body;
  const sql = "INSERT INTO items (name, type) VALUES (?, ?)";
  connection.query(sql, [name, type], (err, results) => {
    if (err) {
      console.log(`Error creating item: ${err}`);
      return res.status(500).send("Error creating item");
    }
    res.status(201).send("Item successfully created!");
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, type } = req.body;

  const sql = "UPDATE items SET name = ?, type = ? WHERE id = ?";
  connection.query(sql, [name, type, id], (err, results) => {
    if (err) {
      console.log(`Error creating item: ${err}`);
      return res.status(500).send("Error updating item");
    }
    res.status(200).send("Item successfully updated!");
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM items WHERE id = ?";
  connection.query(sql, [id], (err, results) => {
    if (err) {
      console.log(`Error deleting item with ID: '${id}'`);
      res.status(500).send("Error deleting item");
    }
    if (results.affectedRows === 0) {
      console.log(`Inexistent item '${id}' queried`);
      res.status(404).send("Item not found :(");
    }
    console.log(`Item with ID: '${id}' successfully deleted`);
  });
});

module.exports = router;

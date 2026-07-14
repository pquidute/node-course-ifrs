const Item = require("../models/Item");

exports.createItem = async (req, res) => {
  try {
    const item = new Item(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: `error creating item`, error });
  }
};

exports.getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: `error getting items`, error });
  }
};

exports.getItemById = async (req, res) => {
  const { id } = req.params;
  try {
    const item = await Item.findById(id);
    if (!item) {
      res.status(404).json({ message: "item not found" });
    }
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: `error getting item '${id}`, error });
  }
};

exports.updateItem = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedItem = await Item.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updatedItem) {
      return res.status(404).json({ message: "item not found" });
    }
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: `error updating item '${id}'`, error });
  }
};

exports.deleteItem = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ message: "item not found" });
    }
    res.status(200).json({ message: `item '${id}' successfully deleted` });
  } catch (error) {
    res.status(500).json({ message: `error deleting item '${id}'`, error });
  }
};

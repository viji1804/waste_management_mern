const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const Waste = require("../models/Waste");
router.get("/", async (req, res) => {
  try {
    const data = await Waste.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const waste = new Waste(req.body);
    await waste.save();
    res.status(200).json({ message: "data saved successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const waste = await Waste.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(waste);
  } catch (err) {
    res.status(500).json({ message: "server issue" });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Waste.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const waste = await Waste.findById(req.params.id);
    res.json(waste);
  } catch (err) {
    res.status(400).json({ message: "not found" });
  }
});

module.exports = router;

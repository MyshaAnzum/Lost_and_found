const express = require("express");
const router = express.Router();

const {
  createItem,
  getItems
} = require("../controllers/itemController");

const { protect } = require("../middleware/authMiddleware");

// Post an item
router.post("/", protect, createItem);

// Browse and search items
router.get("/", getItems);

module.exports = router;
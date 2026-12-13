const express = require("express");
const router = express.Router();

const Item = require("../models/Item");
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// EDIT OWN POST
router.put("/:id", protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    const isOwner =
      item.posted_by.toString() === req.user._id.toString();

    if (!isOwner) {
      return res.status(403).json({
        message: "You can edit only your own posts"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "location",
      "item_date"
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        item[field] = req.body[field];
      }
    });

    await item.save();

    res.json({
      message: "Item updated successfully",
      item
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// DELETE OWN POST OR ADMIN DELETE ANY POST
router.delete("/:id", protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    const isOwner =
      item.posted_by.toString() === req.user._id.toString();

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You cannot delete this post"
      });
    }

    await item.deleteOne();

    res.json({
      message: "Item deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// ADMIN STATISTICS
router.get(
  "/admin/statistics",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const totalItems = await Item.countDocuments();
      const lostItems = await Item.countDocuments({ type: "Lost" });
      const foundItems = await Item.countDocuments({ type: "Found" });

      res.json({
        totalItems,
        lostItems,
        foundItems
      });

    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

module.exports = router;
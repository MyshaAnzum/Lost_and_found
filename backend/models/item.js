const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Lost", "Found"],
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    itemDate: {
      type: Date,
      required: true,
      validate: {
        validator: function(value) {
          return value <= new Date();
        },
        message: "Item date cannot be in the future"
      }
    },

    hiddenDetail: {
      type: String,
      select: false
    },

    status: {
      type: String,
      enum: ["Open", "Returned", "Resolved"],
      default: "Open"
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
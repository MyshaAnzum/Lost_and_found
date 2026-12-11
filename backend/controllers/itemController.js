const Item = require("../models/item");

// F3: Post an Item
exports.createItem = async (req, res) => {
  try {
    const {
      type,
      title,
      description,
      category,
      location,
      itemDate,
      hiddenDetail
    } = req.body;

    if (
      !type || !title || !description ||
      !category || !location || !itemDate
    ) {
      return res.status(400).json({
        message: "All required fields must be provided"
      });
    }

    if (!["Lost", "Found"].includes(type)) {
      return res.status(400).json({
        message: "Invalid item type"
      });
    }

    if (new Date(itemDate) > new Date()) {
      return res.status(400).json({
        message: "Future date is not allowed"
      });
    }

    if (type === "Found" && !hiddenDetail?.trim()) {
      return res.status(400).json({
        message: "Hidden detail is required for Found items"
      });
    }

    const item = await Item.create({
      type,
      title,
      description,
      category,
      location,
      itemDate,
      hiddenDetail: type === "Found" ? hiddenDetail : undefined,
      postedBy: req.user._id
    });

    res.status(201).json({
      message: "Item posted successfully",
      item
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// F4: Browse and Search Items
exports.getItems = async (req, res) => {
  try {
    const {
      keyword = "",
      type,
      category,
      page = 1
    } = req.query;

    const limit = 6;
    const currentPage = Math.max(1, Number(page) || 1);

    const filter = {
      status: "Open"
    };

    if (type && ["Lost", "Found"].includes(type)) {
      filter.type = type;
    }

    if (category) {
      filter.category = category;
    }

    if (keyword.trim()) {
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        { location: { $regex: keyword, $options: "i" } }
      ];
    }

    const totalItems = await Item.countDocuments(filter);

    const items = await Item.find(filter)
      .select("-hiddenDetail")
      .populate("postedBy", "name")
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * limit)
      .limit(limit);

    res.status(200).json({
      items,
      currentPage,
      totalPages: Math.ceil(totalItems / limit),
      totalItems
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
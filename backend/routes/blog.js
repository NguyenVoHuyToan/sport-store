const express = require("express");
const { getBlogByCategory } = require("../controller/blogController");

const router = express.Router();

// @route   GET /api/blogs/:category
router.get("/:category", getBlogByCategory);

module.exports = router;
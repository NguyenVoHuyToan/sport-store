const express = require("express");
const { getBanners } = require("../controller/bannerController");

const router = express.Router();

// @route   GET /api/banners
router.get("/", getBanners);

module.exports = router;
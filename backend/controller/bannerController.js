const Banner = require("../model/Banner");

// @desc    Get all banners
// @route   GET /api/banners
// @access  Public
const getBanners = async (req, res, next) => {
  try {
    const banners = await Banner.find();
    res.status(200).json(banners);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getBanners
};

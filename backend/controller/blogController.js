const Blog = require("../model/Blog");

// @desc    Get blog by category
// @route   GET /api/blogs/:category
// @access  Public
const getBlogByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    const blog = await Blog.findOne({ category });

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    res.status(200).json(blog);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getBlogByCategory
};

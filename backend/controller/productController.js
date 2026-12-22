const Product = require("../model/Product");
const mongoose = require("mongoose");

// @desc    Get all products with filters
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const { category, priceRange, brand, shoeSize, clothingSize } = req.query;
    let query = {};

    if (category) query.category = category;
    if (priceRange && typeof priceRange === "string") {
      const [min, max] = priceRange.split(",").map(Number);
      if (!isNaN(min) && !isNaN(max)) {
        query.price = { $gte: min, $lte: max };
      }
    }
    if (brand) query.brand = brand;
    if (shoeSize) {
      const sizes = shoeSize.split(",").map(Number).filter((s) => !isNaN(s));
      if (sizes.length) query.shoeSizes = { $in: sizes };
    }
    if (clothingSize) {
      const sizes = clothingSize.split(",").filter((s) => s.trim() !== "");
      if (sizes.length) query.clothingSizes = { $in: sizes };
    }

    const products = await Product.find(query);
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

// @desc    Search products
// @route   GET /api/products/search
// @access  Public
const searchProducts = async (req, res, next) => {
  try {
    const query = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";
    if (!query) return res.status(200).json([]);
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const products = await Product.find({
      name: { $regex: escapedQuery, $options: "i" },
    });
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

// @desc    Get a single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ msg: "Invalid ID" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

// @desc    Create a new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ msg: "Invalid ID" });
    }

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// @desc    Add a review
// @route   POST /api/products/:id/review
// @access  Private
const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const numericRating = Number(rating);
    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5 || typeof comment !== "string" || !comment.trim()) {
      return res.status(400).json({ msg: "Please provide both rating and comment" });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ msg: "Invalid ID" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    const newReview = {
      user: req.user._id,
      name: req.user.name,
      rating: numericRating,
      comment: comment.trim()
    };

    product.reviews.push(newReview);
    product.numReviews = product.reviews.length;
    product.rating = product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.numReviews;
    await product.save();

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

// @desc    Get highlight products
// @route   GET /api/products/highlight
// @access  Public
const getHighlightProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isHighlight: true })
      .select("_id name image images price discountPrice category brand countInStock rating numReviews");
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isFeatured: true }).limit(5);
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

// @desc    Get similar products
// @route   GET /api/products/:id/similar
// @access  Public
const getSimilarProducts = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    const similarProducts = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
    }).limit(4);

    res.status(200).json(similarProducts);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProducts,
  searchProducts,
  getHighlightProducts,
  getFeaturedProducts,
  getProductById,
  getSimilarProducts,
  createProduct,
  deleteProduct,
  addReview
};

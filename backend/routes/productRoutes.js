const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  getProducts,
  searchProducts,
  getHighlightProducts,
  getFeaturedProducts,
  getProductById,
  getSimilarProducts,
  createProduct,
  deleteProduct,
  addReview
} = require("../controller/productController");

// Product list & creation
router.route("/")
  .get(getProducts)
  .post(protect, createProduct);

// Specific filters
router.get("/highlight", getHighlightProducts);
router.get("/featured", getFeaturedProducts);
router.get("/search", searchProducts);

// Individual product operations
router.route("/:id")
  .get(getProductById)
  .delete(protect, deleteProduct);

router.get("/:id/similar", getSimilarProducts);

// Reviews
router.post("/:id/review", protect, addReview);

module.exports = router;

const express = require("express");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/admin/dashboard", protect, authorize("admin"), (req,res) => {
    res.json({msg: "Welcome Admin!"});
});

module.exports = router;
const User = require("../model/User");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

// @desc    Get user checkout information
// @route   GET /api/user/checkout-info/:userId
// @access  Private
const getUserCheckoutInfo = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId || req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      name: user.name,
      phone: user.phone,
      address: user.address,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user checkout information
// @route   PUT /api/user/checkout-info/:userId
// @access  Private
const updateUserCheckoutInfo = async (req, res, next) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.userId || req.user.id,
      { name, phone, address },
      { new: true, upsert: true }
    );
    res.status(200).json({ message: "User info updated", user });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload user avatar
// @route   POST /api/user/avatar
// @access  Private
const uploadAvatar = async (req, res, next) => {
  try {
    const userId = req.body.userId || req.user.id;

    if (!req.file) return res.status(400).json({ message: "No file found" });

    const filename = `resized-${Date.now()}-${req.file.originalname}`;
    const uploadDir = path.join(__dirname, "../uploads");
    const resizedPath = path.join(uploadDir, filename);

    // Resize image using sharp
    await sharp(req.file.path).resize(300, 300).toFile(resizedPath);

    // Delete original file
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    const avatarPath = `/uploads/${filename}`;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.avatar = avatarPath;
    await user.save();

    res.status(200).json({ msg: "Avatar updated successfully", avatar: avatarPath });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserCheckoutInfo,
  updateUserCheckoutInfo,
  uploadAvatar
};

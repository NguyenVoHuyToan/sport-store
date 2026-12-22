const mongoose = require("mongoose");
const Order = require("../model/Order");
const Product = require("../model/Product");

const createOrder = async (req, res, next) => {
  const { orderItems, shippingAddress, paymentMethod } = req.body;

  if (
    !Array.isArray(orderItems) ||
    orderItems.length === 0 ||
    typeof shippingAddress?.address !== "string" ||
    !shippingAddress.address.trim() ||
    typeof shippingAddress?.phoneNumber !== "string" ||
    !shippingAddress.phoneNumber.trim() ||
    !/^\+?\d{9,15}$/.test(shippingAddress.phoneNumber.trim().replace(/[\s()-]/g, "")) ||
    paymentMethod !== "COD"
  ) {
    return res.status(400).json({ message: "Vui lòng kiểm tra sản phẩm, địa chỉ và phương thức thanh toán." });
  }

  const requestedItems = [];
  for (const item of orderItems) {
    if (!item || typeof item !== "object") {
      return res.status(400).json({ message: "Thông tin sản phẩm trong đơn hàng không hợp lệ." });
    }
    const productId = item.productId || item._id;
    const quantity = Number(item.quantity);
    if (!mongoose.Types.ObjectId.isValid(productId) || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ message: "Thông tin sản phẩm trong đơn hàng không hợp lệ." });
    }
    requestedItems.push({
      productId,
      quantity,
      size: typeof item.size === "string" ? item.size : "",
      color: typeof item.color === "string" ? item.color : "",
    });
  }

  const reserved = [];
  try {
    const items = [];
    let itemsPrice = 0;

    for (const item of requestedItems) {
      const product = await Product.findById(item.productId);
      if (!product) {
        const error = new Error("Một sản phẩm trong đơn hàng không còn tồn tại.");
        error.statusCode = 404;
        throw error;
      }

      if (item.size && product.sizes?.length && !product.sizes.includes(item.size)) {
        const error = new Error(`Size ${item.size} không còn khả dụng.`);
        error.statusCode = 400;
        throw error;
      }
      if (item.color && product.colors?.length && !product.colors.includes(item.color)) {
        const error = new Error(`Màu ${item.color} không còn khả dụng.`);
        error.statusCode = 400;
        throw error;
      }

      const stockReserved = await Product.findOneAndUpdate(
        { _id: product._id, countInStock: { $gte: item.quantity } },
        { $inc: { countInStock: -item.quantity } },
        { new: true }
      );
      if (!stockReserved) {
        const error = new Error(`${product.name} không đủ số lượng tồn kho.`);
        error.statusCode = 409;
        throw error;
      }

      reserved.push({ productId: product._id, quantity: item.quantity });
      const price = product.discountPrice > 0 ? product.discountPrice : product.price;
      itemsPrice += price * item.quantity;
      items.push({
        product: product._id,
        name: product.name,
        image: product.image || product.images?.[0] || "",
        price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      });
    }

    const order = await Order.create({
      user: req.user._id,
      orderItems: items,
      shippingAddress: {
        address: shippingAddress.address.trim(),
        phoneNumber: shippingAddress.phoneNumber.trim(),
      },
      paymentMethod,
      itemsPrice,
      shippingPrice: 0,
      totalPrice: itemsPrice,
    });

    return res.status(201).json(order);
  } catch (error) {
    const rollbackErrors = [];
    for (const item of reserved) {
      try {
        await Product.updateOne({ _id: item.productId }, { $inc: { countInStock: item.quantity } });
      } catch (rollbackError) {
        rollbackErrors.push(rollbackError);
      }
    }
    if (rollbackErrors.length > 0) {
      console.error("Order inventory rollback failed.", rollbackErrors);
      return next(new Error("Đơn hàng chưa hoàn tất và tồn kho cần được kiểm tra."));
    }
    return next(error);
  }
};

module.exports = { createOrder };

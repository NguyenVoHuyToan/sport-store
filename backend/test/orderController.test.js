const assert = require("node:assert/strict");
const test = require("node:test");
const mongoose = require("mongoose");
const Order = require("../model/Order");
const Product = require("../model/Product");
const { createOrder } = require("../controller/orderController");

const makeResponse = () => ({
  statusCode: 200,
  body: null,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
});

const makeRequest = (productId) => ({
  user: { _id: new mongoose.Types.ObjectId() },
  body: {
    orderItems: [{ productId, quantity: 2, size: "M", color: "Black" }],
    shippingAddress: { address: "1 Main Street", phoneNumber: "0900000000" },
    paymentMethod: "COD",
    totalPrice: 1,
  },
});

const restoreMethods = (t) => {
  const methods = {
    findById: Product.findById,
    findOneAndUpdate: Product.findOneAndUpdate,
    updateOne: Product.updateOne,
    create: Order.create,
  };
  t.after(() => {
    Object.assign(Product, {
      findById: methods.findById,
      findOneAndUpdate: methods.findOneAndUpdate,
      updateOne: methods.updateOne,
      create: methods.create,
    });
  });
};

test("creates an order using database prices and atomically reserves available stock", async (t) => {
  restoreMethods(t);
  const productId = new mongoose.Types.ObjectId();
  const product = {
    _id: productId,
    name: "Training shirt",
    image: "/uploads/shirt.jpg",
    images: [],
    price: 100,
    discountPrice: 80,
    sizes: ["M"],
    colors: ["Black"],
    countInStock: 5,
  };
  let createdOrder;
  let stockFilter;

  Product.findById = async () => product;
  Product.findOneAndUpdate = async (filter) => {
    stockFilter = filter;
    return product;
  };
  Order.create = async (order) => {
    createdOrder = order;
    return { _id: "order-1", ...order };
  };

  const response = makeResponse();
  let nextError;
  await createOrder(makeRequest(productId.toString()), response, (error) => {
    nextError = error;
  });

  assert.equal(nextError, undefined);
  assert.equal(response.statusCode, 201);
  assert.equal(createdOrder.totalPrice, 160);
  assert.equal(createdOrder.orderItems[0].price, 80);
  assert.equal(stockFilter.countInStock.$gte, 2);
});

test("returns a conflict and does not create an order when stock is insufficient", async (t) => {
  restoreMethods(t);
  const productId = new mongoose.Types.ObjectId();
  const product = {
    _id: productId,
    name: "Training shirt",
    price: 100,
    discountPrice: 0,
    sizes: ["M"],
    colors: ["Black"],
  };
  let orderCreated = false;

  Product.findById = async () => product;
  Product.findOneAndUpdate = async () => null;
  Order.create = async () => {
    orderCreated = true;
  };

  const response = makeResponse();
  let nextError;
  await createOrder(makeRequest(productId.toString()), response, (error) => {
    nextError = error;
  });

  assert.equal(nextError.statusCode, 409);
  assert.equal(orderCreated, false);
});

test("restores reserved stock if saving the order fails", async (t) => {
  restoreMethods(t);
  const productId = new mongoose.Types.ObjectId();
  const product = {
    _id: productId,
    name: "Training shirt",
    price: 100,
    discountPrice: 0,
    sizes: ["M"],
    colors: ["Black"],
  };
  const restored = [];

  Product.findById = async () => product;
  Product.findOneAndUpdate = async () => product;
  Product.updateOne = async (...args) => {
    restored.push(args);
  };
  Order.create = async () => {
    throw new Error("database write failed");
  };

  const response = makeResponse();
  let nextError;
  await createOrder(makeRequest(productId.toString()), response, (error) => {
    nextError = error;
  });

  assert.equal(nextError.message, "database write failed");
  assert.equal(restored.length, 1);
  assert.equal(restored[0][1].$inc.countInStock, 2);
});

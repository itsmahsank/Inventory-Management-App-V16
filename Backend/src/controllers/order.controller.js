const Order = require("../models/order.model");
const Product = require("../models/product.model");
const User = require("../models/user.model");

const createOrder = async (req, res) => {
  try {
    const { products } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ message: "No products in order" });
    }

    let totalPrice = 0;
    const orderProducts = [];

    for (let item of products) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res
          .status(404)
          .json({ message: `Product not found: ${item.product}` });
      }
      if (product.stock < item.quantity) {
        return res
          .status(400)
          .json({ message: `Not enough stock for ${product.name}` });
      }

      totalPrice += product.price * item.quantity;

      product.stock -= item.quantity;
      await product.save();

      orderProducts.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    const order = new Order({
      user: req.user._id,
      products: orderProducts,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


const getMyOrders = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 5,
      sortField = 'createdAt',
      sortOrder = 'desc',
      name,
      quantity,
      status,
    } = req.query;

    page = Number(page);
    limit = Number(limit);

    const query = { user: req.user._id };

    if (status) {
      query.status = status.toLowerCase();
    }

    if (quantity) {
      query['products.quantity'] = Number(quantity);
    }

    if (name) {
      query['products.name'] = { $regex: name, $options: 'i' };
    }

    const total = await Order.countDocuments(query);

    const orders = await Order.find(query)
      .sort({ [sortField]: sortOrder === 'asc' ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ orders, total, page, limit });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


const getAllOrders = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 5,
      sortField = "createdAt",
      sortOrder = "desc",
      name,
      quantity,
      user,
      price,
      status,
    } = req.query;

    page = Number(page);
    limit = Number(limit);

    const query = {};

    if (status) query.status = status.toLowerCase();
    if (quantity) query["products.quantity"] = Number(quantity);
    // Filter by product line item price (exact match)
    if (price) query["products.price"] = Number(price);
    if (name) query["products.name"] = { $regex: name, $options: "i" };

    if (user) {
      const users = await User.find({
        name: { $regex: user, $options: "i" },
      }).select("_id");
      const userIds = users.map((u) => u._id);
      query.user = { $in: userIds };
    }

    console.log('Query for getAllOrders:', JSON.stringify(query, null, 2));
    
    // Debug: Show sample order data to understand price structure
    const sampleOrder = await Order.findOne().populate("user", "name email");
    if (sampleOrder) {
      console.log('Sample order data:', JSON.stringify({
        totalPrice: sampleOrder.totalPrice,
        products: sampleOrder.products.map(p => ({ name: p.name, price: p.price, quantity: p.quantity }))
      }, null, 2));
    }
    
    const total = await Order.countDocuments(query);

    const orders = await Order.find(query)
      .populate("user", "name email")
      .sort({ [sortField]: sortOrder === "asc" ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      orders,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["pending", "shipped", "delivered", "cancelled"];
    const normalized = (status || "").toLowerCase().trim();

    if (!allowedStatuses.includes(normalized)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = normalized;
    const updatedOrder = await order.save();

    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};

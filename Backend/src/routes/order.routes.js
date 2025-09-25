const express = require("express");
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/order.controller.js");
const { verify, admin } = require("../middlewars/auth.middleware");

const router = express.Router();

router.post("/", verify, createOrder);
router.get("/my", verify, getMyOrders);

router.get("/", verify, admin, getAllOrders);
router.put("/:id/status", verify, admin, updateOrderStatus);

module.exports = router;

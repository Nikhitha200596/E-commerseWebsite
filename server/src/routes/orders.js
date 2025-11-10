import express from "express";
import asyncHandler from "express-async-handler";
import Order from "../models/Order.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// 📦 Create a new order
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { items, total, address, paymentMethod } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ message: "No items in order" });

    const expected = new Date();
    expected.setDate(expected.getDate() + 4); // ⏰ delivery after 4 days

    const order = await Order.create({
      user: req.user._id,
      items,
      total,
      address,
      paymentMethod,
      expectedDelivery: expected,
    });

    res.status(201).json(order);
  })
);

// 📋 Get user's orders
router.get(
  "/my",
  protect,
  asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort("-createdAt");
    res.json(orders);
  })
);

// 🔄 Update order status (for admin)
router.put(
  "/:id/status",
  protect,
  asyncHandler(async (req, res) => {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Not authorized" });

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = req.body.status || order.status;
    await order.save();
    res.json(order);
  })
);

export default router;

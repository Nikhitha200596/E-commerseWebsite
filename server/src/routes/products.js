import express from "express";
import asyncHandler from "express-async-handler";
import Product from "../models/Product.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

/**
 * @desc    Get all products (supports search, category filter, and sorting)
 * @route   GET /api/products
 * @access  Public
 */
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { q, category, sort } = req.query;

    // --- Build flexible filter object ---
    const filter = {};

    // Category filter (exact or partial match)
    if (category) {
      filter.category = { $regex: category, $options: "i" };
    }

    // Smart text search (matches name, category, and description)
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }

    // --- Sorting options ---
    const sortOptions = {};
    if (sort === "price_asc") sortOptions.price = 1;
    else if (sort === "price_desc") sortOptions.price = -1;
    else sortOptions.createdAt = -1; // Default: newest first

    // --- Fetch products ---
    const products = await Product.find(filter)
      .sort(sortOptions)
      .limit(200)
      .exec();

    res.status(200).json(products);
  })
);

/**
 * @desc    Get single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  })
);

/**
 * @desc    Add a product review
 * @route   POST /api/products/:id/reviews
 * @access  Private
 */
router.post(
  "/:id/reviews",
  protect,
  asyncHandler(async (req, res) => {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this product" });
    }

    const review = {
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
      createdAt: new Date(),
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => acc + item.rating, 0) /
      product.reviews.length;

    await product.save();

    res.status(201).json({ message: "Review added", product });
  })
);

/**
 * @desc    Toggle wishlist (add/remove product)
 * @route   POST /api/products/:id/wishlist
 * @access  Private
 */
router.post(
  "/:id/wishlist",
  protect,
  asyncHandler(async (req, res) => {
    const productId = req.params.id;

    const exists = req.user.wishlist.some(
      (id) => id.toString() === productId.toString()
    );

    if (exists) {
      req.user.wishlist = req.user.wishlist.filter(
        (id) => id.toString() !== productId.toString()
      );
    } else {
      req.user.wishlist.push(productId);
    }

    await req.user.save();
    res.status(200).json({ wishlist: req.user.wishlist });
  })
);

export default router;

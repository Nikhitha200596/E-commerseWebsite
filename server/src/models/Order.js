import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        name: String,
        price: Number,
        qty: Number,
        image: String,
      },
    ],
    total: { type: Number, required: true },
    address: {
      name: String,
      phone: String,
      address: String,
      city: String,
      pincode: String,
    },
    location: {
      lat: Number,
      lng: Number,
      detected: { type: Boolean, default: false },
    },
    paymentMethod: { type: String, default: "Cash on Delivery" },
    status: {
      type: String,
      enum: ["Pending", "Shipped", "Out for Delivery", "Delivered"],
      default: "Pending",
    },
    expectedDelivery: Date,
    orderedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);

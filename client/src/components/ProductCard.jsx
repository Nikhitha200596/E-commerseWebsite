import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../state/cart.jsx";
import toast from "react-hot-toast";

export default function ProductCard({ p }) {
  const { add } = useCart();

  const handleAdd = () => {
    add(p);
    toast.success(`${p.name} added to cart 🛒`, {
      position: "bottom-right",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 p-3 border border-gray-100 dark:border-zinc-800"
    >
      {/* Product Image */}
      <Link to={`/product/${p._id}`} className="block relative">
        <img
          src={p.images?.[0]}
          alt={p.name}
          className="h-48 w-full object-cover rounded-xl transition-transform duration-200 hover:scale-105"
        />
        {p.stock <= 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            Out of Stock
          </span>
        )}
      </Link>

      {/* Product Info */}
      <div className="mt-3">
        <Link to={`/product/${p._id}`}>
          <h3 className="font-bold text-lg line-clamp-1 hover:text-blue-600 transition-colors">
            {p.name}
          </h3>
        </Link>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-1">
          {p.description}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-extrabold text-xl text-blue-600">
            ₹{p.price?.toLocaleString("en-IN")}
          </span>

          {p.stock > 0 ? (
            <button
              onClick={handleAdd}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium shadow-sm transition"
            >
              Add
            </button>
          ) : (
            <button
              disabled
              className="bg-gray-400 text-white px-4 py-1.5 rounded-lg text-sm font-medium cursor-not-allowed"
            >
              Out
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

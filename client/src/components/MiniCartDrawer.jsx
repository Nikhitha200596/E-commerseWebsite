import { motion, AnimatePresence } from "framer-motion";
import { useCartSummary } from "../state/cart.jsx";
import { Link } from "react-router-dom";

export default function MiniCartDrawer({ open, onClose }) {
  const { items, totalQty, totalPrice } = useCartSummary();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* --- Overlay --- */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* --- Drawer --- */}
          <motion.div
            className="fixed top-0 right-0 w-80 h-full bg-white dark:bg-zinc-900 shadow-2xl z-50 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* --- Header --- */}
            <div className="flex justify-between items-center p-4 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xl font-bold">🛒 Your Cart</h2>
              <button
                onClick={onClose}
                className="text-gray-600 dark:text-gray-300 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            {/* --- Cart Items --- */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {items.length === 0 ? (
                <p className="text-gray-500 text-center">Your cart is empty.</p>
              ) : (
                items.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-medium">x {item.qty}</p>
                  </div>
                ))
              )}
            </div>

            {/* --- Footer --- */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 p-4">
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>
              <Link
                to="/cart"
                onClick={onClose}
                className="mt-3 w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
              >
                Proceed to Checkout
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

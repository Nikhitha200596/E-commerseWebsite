import { useCartSummary } from "../state/cart.jsx";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function CartPage() {
  const { items, totalQty, totalPrice } = useCartSummary();
  const navigate = useNavigate();

  // 🧠 Navigate to checkout
  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error("Your cart is empty 🛒");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="container-safe py-10">
      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <p>Your cart is empty.</p>
          <Link
            to="/shop"
            className="inline-block mt-4 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {/* --- Cart Items List --- */}
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-3"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg shadow"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-sm text-gray-500">₹{item.price}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <p className="text-gray-600">x {item.qty}</p>
                  <p className="font-bold text-gray-900 dark:text-gray-100">
                    ₹{(item.price * item.qty).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* --- Order Summary --- */}
          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <p className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Total items:</span>
              <span>{totalQty}</span>
            </p>
            <p className="flex justify-between text-gray-700 dark:text-gray-300 text-lg font-semibold mt-3">
              <span>Total:</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </p>

            <button
              onClick={handleCheckout}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
            >
              Proceed to Checkout →
            </button>

            <Link
              to="/shop"
              className="block text-center text-sm text-blue-600 mt-4 hover:underline"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

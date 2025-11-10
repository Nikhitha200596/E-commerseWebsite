import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../services/api.js";
import { useCart } from "../state/cart.jsx";
import { useAuth } from "../state/auth.jsx";
import { useUI } from "../state/ui.js"; // ✅ for opening MiniCart Drawer
import toast, { Toaster } from "react-hot-toast";

export default function Product() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();
  const { user, authFetch } = useAuth();
  const { openCart } = useUI(); // ✅ new Zustand UI hook

  useEffect(() => {
    setLoading(true);
    getProduct(id)
      .then((data) => setP(data))
      .catch(() => toast.error("⚠️ Product not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const addReview = async () => {
    const rating = Number(prompt("⭐ Enter rating (1–5):"));
    const comment = prompt("💬 Write your review:");
    if (!rating || rating < 1 || rating > 5 || !comment) {
      toast.error("Please enter a valid rating and comment");
      return;
    }

    try {
      const res = await authFetch(
        `${import.meta.env.VITE_API_BASE}/api/products/${id}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rating, comment }),
        }
      );

      if (res.ok) {
        const updated = await res.json();
        setP(updated);
        toast.success("✅ Review added successfully!");
      } else {
        const err = await res.json();
        toast.error(err.message || "Failed to add review");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-96">
        <p className="animate-pulse text-gray-500 text-lg">
          Loading product...
        </p>
      </div>
    );

  if (!p)
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-gray-500 text-lg">Product not found.</p>
      </div>
    );

  return (
    <div className="container-safe py-10">
      <Toaster position="bottom-right" />

      <div className="grid md:grid-cols-2 gap-8">
        {/* --- Product Image --- */}
        <div className="relative">
          <img
            src={p.images?.[0]}
            alt={p.name}
            className="w-full rounded-2xl shadow-lg object-cover aspect-square"
          />
          {p.stock <= 0 && (
            <span className="absolute top-4 left-4 bg-red-600 text-white text-xs px-2 py-1 rounded">
              Out of stock
            </span>
          )}
        </div>

        {/* --- Product Info --- */}
        <div className="space-y-4">
          <h1 className="text-3xl font-extrabold">{p.name}</h1>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {p.description}
          </p>

          <div className="flex items-center gap-2 text-yellow-500 text-sm">
            <span>⭐ {p.rating?.toFixed?.(1) ?? p.rating}</span>
            <span className="text-gray-400">
              ({p.reviews?.length || 0} reviews)
            </span>
          </div>

          <p className="text-4xl font-bold text-blue-600">
            ₹{p.price?.toLocaleString("en-IN")}
          </p>

          {/* --- Action Buttons --- */}
          <div className="flex gap-3 pt-3">
            <button
              onClick={() => {
                add(p);
                openCart(); // ✅ instantly open the drawer
                toast.success(`${p.name} added to cart 🛒`, {
                  position: "bottom-right",
                });
              }}
              disabled={p.stock <= 0}
              className={`px-5 py-2 rounded-lg font-semibold shadow transition ${
                p.stock > 0
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-400 cursor-not-allowed text-white"
              }`}
            >
              {p.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>

            {user && (
              <button
                onClick={addReview}
                className="px-5 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                ✍️ Add Review
              </button>
            )}
          </div>

          {/* --- Reviews Section --- */}
          <div className="mt-6 p-4 border dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-900">
            <h3 className="text-lg font-bold mb-3">Customer Reviews</h3>
            <ul className="space-y-3 text-sm">
              {(p.reviews || []).length > 0 ? (
                p.reviews.map((r) => (
                  <li
                    key={r._id}
                    className="border-b border-gray-200 dark:border-gray-700 pb-2"
                  >
                    <div className="font-semibold text-yellow-500">
                      ⭐ {r.rating}
                    </div>
                    <div className="text-gray-700 dark:text-gray-300">
                      {r.comment}
                    </div>
                  </li>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No reviews yet.</p>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

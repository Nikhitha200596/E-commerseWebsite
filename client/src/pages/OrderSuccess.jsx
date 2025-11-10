import { useEffect, useState } from "react";
import { useAuth } from "../state/auth.jsx";
import toast from "react-hot-toast";

export default function Orders() {
  const { authFetch } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    authFetch(`${import.meta.env.VITE_API_BASE}/api/orders/my`)
      .then((res) => (res.ok ? res.json() : []))
      .then(setOrders)
      .catch(() => toast.error("Failed to load orders"));
  }, []);

  return (
    <div className="container-safe py-10">
      <h1 className="text-3xl font-bold mb-6">📦 My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">You haven’t placed any orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-lg bg-white dark:bg-zinc-900"
            >
              {/* --- Order Header --- */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg text-gray-800 dark:text-gray-100">
                  Order #{order._id.slice(-6).toUpperCase()}
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Out for Delivery"
                      ? "bg-yellow-100 text-yellow-700"
                      : order.status === "Shipped"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* --- Order Items --- */}
              <div className="divide-y divide-gray-200 dark:divide-gray-700 mb-4">
                {order.items.map((i) => (
                  <div
                    key={i.product}
                    className="flex justify-between items-center py-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={i.image}
                        alt={i.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium">{i.name}</p>
                        <p className="text-sm text-gray-500">Qty: {i.qty}</p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-800 dark:text-gray-100">
                      ₹{(i.price * i.qty).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              {/* --- Delivery Info --- */}
              <div className="flex flex-col sm:flex-row justify-between gap-4 text-sm text-gray-600 dark:text-gray-300">
                <div>
                  <p>
                    <span className="font-semibold">Ordered on:</span>{" "}
                    {new Date(order.orderedAt).toLocaleString("en-IN")}
                  </p>
                  <p>
                    <span className="font-semibold">Expected Delivery:</span>{" "}
                    {new Date(order.expectedDelivery).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="font-semibold">Shipping To:</span>{" "}
                    {order.address?.address}, {order.address?.city} -{" "}
                    {order.address?.pincode}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-lg">
                    Total: ₹{order.total.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-gray-500">
                    Payment: {order.paymentMethod}
                  </p>
                </div>
              </div>

              {/* --- Tracking Bar --- */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-gray-500 uppercase font-medium">
                  <span>Pending</span>
                  <span>Shipped</span>
                  <span>Out for Delivery</span>
                  <span>Delivered</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full mt-1">
                  <div
                    className={`h-2 rounded-full ${
                      order.status === "Pending"
                        ? "w-1/4 bg-gray-400"
                        : order.status === "Shipped"
                        ? "w-1/2 bg-blue-500"
                        : order.status === "Out for Delivery"
                        ? "w-3/4 bg-yellow-500"
                        : "w-full bg-green-500"
                    }`}
                  ></div>
                </div>
              </div>

              {/* --- Location (if detected) --- */}
              {order.location?.detected && (
                <div className="mt-4 text-sm text-gray-600">
                  <p>
                    📍 Current Location:{" "}
                    <a
                      href={`https://maps.google.com/?q=${order.location.lat},${order.location.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      View on Map
                    </a>
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

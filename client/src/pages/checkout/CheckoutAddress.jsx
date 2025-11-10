import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCartSummary } from "../../state/cart.jsx";

export default function CheckoutAddress() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });
  const { totalQty, totalPrice } = useCartSummary();
  const navigate = useNavigate();

  // 🧭 Auto-detect location
  const detectLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const geoRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );
        const data = await geoRes.json();
        setForm((f) => ({
          ...f,
          address: data.display_name || "",
          city: data.address.city || "",
          pincode: data.address.postcode || "",
        }));
        toast.success("📍 Location detected");
      },
      () => toast.error("Failed to fetch location")
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address)
      return toast.error("Please fill all fields");
    localStorage.setItem("checkoutAddress", JSON.stringify(form));
    navigate("/checkout/payment");
  };

  return (
    <div className="container-safe py-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Delivery Address</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="Full Name"
          className="input"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Phone Number"
          className="input"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <textarea
          placeholder="Address"
          className="input"
          rows="3"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        ></textarea>
        <input
          placeholder="City"
          className="input"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <input
          placeholder="Pincode"
          className="input"
          value={form.pincode}
          onChange={(e) => setForm({ ...form, pincode: e.target.value })}
        />
        <button
          type="button"
          onClick={detectLocation}
          className="bg-yellow-400 px-4 py-2 rounded font-semibold"
        >
          📍 Use Current Location
        </button>
        <div className="flex justify-between mt-6">
          <span className="font-semibold">
            Total: ₹{totalPrice.toLocaleString("en-IN")} ({totalQty} items)
          </span>
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Continue to Payment →
          </button>
        </div>
      </form>
    </div>
  );
}

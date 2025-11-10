import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function CheckoutPayment() {
  const [method, setMethod] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!method) return toast.error("Select a payment method");
    localStorage.setItem("paymentMethod", method);
    navigate("/checkout/confirm");
  };

  return (
    <div className="container-safe py-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Payment Method</h1>

      <div className="space-y-3">
        {["UPI", "Credit/Debit Card", "Cash on Delivery"].map((m) => (
          <label
            key={m}
            className={`flex items-center gap-3 border p-3 rounded cursor-pointer ${
              method === m ? "border-blue-600" : "border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={m}
              checked={method === m}
              onChange={() => setMethod(m)}
            />
            {m}
          </label>
        ))}
      </div>

      <button
        onClick={handleContinue}
        className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        Continue →
      </button>
    </div>
  );
}

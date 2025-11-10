import { useCartSummary } from "../../state/cart.jsx";
import toast from "react-hot-toast";

export default function CheckoutConfirm() {
  const { items, totalPrice } = useCartSummary();
  const address = JSON.parse(localStorage.getItem("checkoutAddress") || "{}");
  const payment = localStorage.getItem("paymentMethod");

  const handlePlaceOrder = async () => {
    if (!items.length) return toast.error("Your cart is empty");
    toast.success("🎉 Order placed successfully!");
    // Here you'd POST to your backend /api/orders
  };

  return (
    <div className="container-safe py-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Confirm Your Order</h1>

      <div className="border rounded-lg p-4 space-y-3">
        <h2 className="font-semibold text-lg">Delivery To</h2>
        <p>{address.name}</p>
        <p>{address.address}</p>
        <p>{address.city} - {address.pincode}</p>
        <p>📞 {address.phone}</p>
      </div>

      <div className="mt-4 border rounded-lg p-4 space-y-3">
        <h2 className="font-semibold text-lg">Payment</h2>
        <p>{payment}</p>
      </div>

      <div className="mt-4 border rounded-lg p-4">
        <h2 className="font-semibold text-lg mb-2">Order Summary</h2>
        {items.map(i => (
          <p key={i._id}>
            {i.name} × {i.qty} = ₹{(i.qty * i.price).toLocaleString("en-IN")}
          </p>
        ))}
        <hr className="my-2" />
        <p className="font-bold">Total: ₹{totalPrice.toLocaleString("en-IN")}</p>
      </div>

      <button
        onClick={handlePlaceOrder}
        className="mt-6 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
      >
        Place Order ✅
      </button>
    </div>
  );
}

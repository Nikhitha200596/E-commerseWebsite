import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Account from "./pages/Account.jsx";
import Admin from "./pages/admin/Admin.jsx";
import CheckoutAddress from "./pages/checkout/CheckoutAddress.jsx";
import CheckoutPayment from "./pages/checkout/CheckoutPayment.jsx";
import CheckoutConfirm from "./pages/checkout/CheckoutConfirm.jsx";
import Orders from "./pages/OrderSuccess.jsx";


export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/checkout" element={<CheckoutAddress />} />
<Route path="/checkout/payment" element={<CheckoutPayment />} />
<Route path="/checkout/confirm" element={<CheckoutConfirm />} />
<Route path="/orders" element={<Orders />} />

      </Route>
    </Routes>
  );
}

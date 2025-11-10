import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import MiniCartDrawer from "./MiniCartDrawer.jsx";
import { Toaster } from "react-hot-toast";
import { useUI } from "../state/ui.js";

export default function Layout() {
  const { cartOpen, openCart, closeCart } = useUI();

  return (
    <>
      <Navbar onCartClick={openCart} />
      <MiniCartDrawer open={cartOpen} onClose={closeCart} />
      <Toaster position="bottom-right" />
      <main className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100">
        <Outlet />
      </main>
    </>
  );
}

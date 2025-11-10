import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createContext, useContext } from "react";
import toast from "react-hot-toast";

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      add: (product) => {
        const items = [...get().items];
        const idx = items.findIndex((i) => i._id === product._id);

        if (idx > -1) {
          items[idx].qty += 1;
          toast.success(`${product.name} quantity updated 🛒`);
        } else {
          items.push({
            _id: product._id,
            name: product.name,
            price: product.price,
            image: product.images?.[0],
            qty: 1,
            productId: product._id,
          });
          toast.success(`${product.name} added to cart 🛒`);
        }

        set({ items });
      },

      remove: (id) =>
        set({
          items: get().items.filter((i) => i._id !== id),
        }),

      setQty: (id, qty) =>
        set({
          items: get().items.map((i) =>
            i._id === id ? { ...i, qty: Math.max(1, qty) } : i
          ),
        }),

      clear: () => set({ items: [] }),
    }),
    { name: "luxkart-cart" }
  )
);

// ✅ Derived selectors for live reactivity
export const useCartSummary = () => {
  const items = useCartStore((state) => state.items);
  const totalQty = items.reduce((a, b) => a + b.qty, 0);
  const totalPrice = items.reduce((a, b) => a + b.qty * b.price, 0);
  return { totalQty, totalPrice, items };
};

const Ctx = createContext(null);
export function CartProvider({ children }) {
  const store = useCartStore();
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx);

import { useMemo, useState } from "react";
import { PRODUCTS, MAX_PRICE } from "./data/products";
import ProductCard from "./components/ProductCard";
import Filters from "./components/Filters";
import Cart from "./components/Cart";

export default function App() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]); // local state: [{ ...product, qty }]
  const [cartOpen, setCartOpen] = useState(false);

  const visible = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) => (category === "All" || p.category === category) && p.price <= maxPrice
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, maxPrice, sort]);

  const addToCart = (product) =>
    setCart((c) =>
      c.find((i) => i.id === product.id)
        ? c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...product, qty: 1 }]
    );

  const changeQty = (id, delta) =>
    setCart((c) =>
      c.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );

  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id));

  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-700 dark:bg-slate-800">
        <h1 className="text-xl font-bold">🛍️ ShopEasy</h1>
        <button
          onClick={() => setCartOpen(true)}
          className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          Cart
          <span className="ml-2 rounded-full bg-white px-2 text-sm text-indigo-600">{itemCount}</span>
        </button>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 p-4 md:grid-cols-[240px_1fr] md:p-6">
        <Filters {...{ category, setCategory, maxPrice, setMaxPrice, sort, setSort }} />
        <section>
          <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
            {visible.length} product{visible.length !== 1 && "s"}
          </p>
          {visible.length ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={addToCart} />
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-slate-500 dark:text-slate-400">
              No products match your filters.
            </p>
          )}
        </section>
      </main>

      {cartOpen && (
        <Cart cart={cart} onChange={changeQty} onRemove={removeItem} onClose={() => setCartOpen(false)} />
      )}
    </div>
  );
}

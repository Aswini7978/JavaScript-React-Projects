import { money } from "../data/products";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-3 rounded-lg bg-slate-100 py-5 text-center text-5xl dark:bg-slate-700">
        {product.icon}
      </div>
      <span className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {product.category}
      </span>
      <h3 className="mb-2 mt-0.5 font-semibold">{product.name}</h3>
      <div className="mt-auto pb-3 text-lg font-bold">{money(product.price)}</div>
      <button
        onClick={() => onAdd(product)}
        className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-700 active:scale-95 dark:bg-indigo-500 dark:hover:bg-indigo-400"
      >
        Add to Cart
      </button>
    </div>
  );
}

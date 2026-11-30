import { CATEGORIES, MAX_PRICE, money } from "../data/products";

const label = "mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400";

export default function Filters({ category, setCategory, maxPrice, setMaxPrice, sort, setSort }) {
  return (
    <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <h2 className={label}>Category</h2>
      <div className="mb-5 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={
              "rounded-full border px-3 py-1.5 text-sm transition " +
              (c === category
                ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500"
                : "border-slate-300 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700")
            }
          >
            {c}
          </button>
        ))}
      </div>

      <h2 className={label}>Max price: {money(maxPrice)}</h2>
      <input
        type="range"
        min="10"
        max={MAX_PRICE}
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        className="mb-5 w-full accent-indigo-600"
      />

      <h2 className={label}>Sort by</h2>
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-600 dark:bg-slate-800"
      >
        <option value="default">Featured</option>
        <option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option>
      </select>
    </aside>
  );
}

import { money } from "../data/products";

export default function Cart({ cart, onChange, onRemove, onClose }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <>
      <div className="fixed inset-0 z-10 bg-black/45" onClick={onClose} />
      <div
        role="dialog"
        aria-label="Shopping cart"
        className="fixed bottom-0 right-0 top-0 z-20 flex w-full max-w-sm flex-col bg-white p-4 shadow-xl dark:bg-slate-800"
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 && (
            <p className="py-10 text-center text-slate-500 dark:text-slate-400">Your cart is empty.</p>
          )}
          {cart.map((i) => (
            <div key={i.id} className="flex items-center gap-3 border-b border-slate-200 py-3 dark:border-slate-700">
              <span className="text-3xl">{i.icon}</span>
              <div className="flex-1">
                <strong>{i.name}</strong>
                <div className="text-sm text-slate-500 dark:text-slate-400">{money(i.price)}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onChange(i.id, -1)}
                  aria-label="Decrease"
                  className="h-7 w-7 rounded-md border border-slate-300 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
                >
                  −
                </button>
                <span className="w-4 text-center">{i.qty}</span>
                <button
                  onClick={() => onChange(i.id, 1)}
                  aria-label="Increase"
                  className="h-7 w-7 rounded-md border border-slate-300 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => onRemove(i.id)}
                aria-label="Remove"
                className="rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-between py-4 text-lg font-bold">
          <span>Total</span>
          <span>{money(total)}</span>
        </div>
        <button
          disabled={!cart.length}
          onClick={() => alert("Demo only – no real checkout!")}
          className="rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-indigo-500"
        >
          Checkout
        </button>
      </div>
    </>
  );
}

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQty } from "../store/cartSlice";

export default function CartDrawer({ open, onClose, onCheckout }) {
  const dispatch = useDispatch();
  const { items, total, status, error } = useSelector((s) => s.cart);

  const changeQty = (id, qty) => {
    if (qty >= 1) {
      dispatch(updateQty({ id, qty }));
    }
  };

  return (
    <div
      className={`fixed inset-0 z-20 ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* drawer */}
      <aside
        className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl p-4 transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-4 border-b pb-3">
          <h2 className="text-lg font-semibold">🛒 Your Cart</h2>
          <button
            className="text-2xl font-bold text-gray-500 hover:text-black"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Loading/Error */}
        {status === "loading" && <p>Loading...</p>}
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {!items?.length && <p className="text-gray-600">Your cart is empty.</p>}

        {/* Cart Items */}
        <div className="flex flex-col gap-4 max-h-[70vh] overflow-auto pr-2">
          {items?.map((it) => (
            <div
              key={it.id}
              className="border rounded-xl p-3 flex gap-3 items-center shadow-sm hover:shadow-md transition"
            >
              {/* Product image */}
              <img
                src={it.product.image}
                alt={it.product.name}
                className="w-16 h-16 object-cover rounded-lg border"
              />

              {/* Product details */}
              <div className="flex-1">
                <div className="font-medium text-gray-800">{it.product.name}</div>
                <div className="text-sm text-gray-500">
                  ₹{it.product.price} × {it.qty}
                </div>
                <div className="font-semibold text-gray-900">
                  ₹{it.lineTotal}
                </div>
              </div>

              {/* Quantity control */}
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center border rounded-lg overflow-hidden shadow-sm">
                  <button
                    onClick={() => changeQty(it.id, it.qty - 1)}
                    className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-lg font-bold"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-medium">
                    {it.qty}
                  </span>
                  <button
                    onClick={() => changeQty(it.id, it.qty + 1)}
                    className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-lg font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  className="text-red-600 text-sm hover:underline"
                  onClick={() => dispatch(removeFromCart(it.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Total + buttons */}
        <div className="mt-6 border-t pt-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-xl font-bold text-black">₹{total || 0}</span>
          </div>

          <div className="flex gap-3">
            <button
              className="w-1/2 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 font-semibold"
              onClick={onClose}
            >
              Close
            </button>
            <button
              disabled={!items?.length}
              onClick={onCheckout}
              className={`w-1/2 py-2 rounded-xl font-semibold text-white ${
                items?.length
                  ? "bg-black hover:bg-gray-800"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

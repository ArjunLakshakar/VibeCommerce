import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkout } from "../store/cartSlice";

export default function CheckoutModal({ open, onClose, onReceipt }) {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.cart);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email) {
      setError("Please fill name and email");
      return;
    }
    try {
      setLoading(true);
      const res = await dispatch(checkout({ name, email })).unwrap();
      onReceipt(res.receipt);
      onClose();
    } catch (err) {
      setError(err?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-30 ${open ? "" : "hidden"}`}>
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl w-[95vw] max-w-md p-5">
        <h3 className="text-lg font-semibold mb-2">Checkout</h3>
        {(!items || items.length === 0) && <p className="text-sm text-gray-600">Cart is empty.</p>}
        <form onSubmit={onSubmit} className="flex flex-col gap-3 mt-2">
          <input className="border rounded-xl px-3 py-2" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="border rounded-xl px-3 py-2" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <div className="flex gap-2 mt-1">
            <button type="button" className="btn flex-1" onClick={onClose}>Cancel</button>
            <button className="btn flex-1" disabled={loading || !items?.length}>
              {loading ? "Processing..." : "Pay (Mock)"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

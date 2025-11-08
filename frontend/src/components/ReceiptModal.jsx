import React from "react";

export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;
  return (
    <div className="fixed inset-0 z-30">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl w-[95vw] max-w-lg p-5">
        <h3 className="text-lg font-semibold mb-4">Receipt</h3>
        <div className="space-y-1 text-sm">
          <div><span className="font-medium">Order ID:</span> {receipt.orderId}</div>
          <div><span className="font-medium">Name:</span> {receipt.name}</div>
          <div><span className="font-medium">Email:</span> {receipt.email}</div>
          <div><span className="font-medium">When:</span> {new Date(receipt.timestamp).toLocaleString()}</div>
        </div>
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Items</h4>
          <div className="space-y-2 max-h-56 overflow-auto">
            {receipt.items.map((it, idx) => (
              <div key={idx} className="flex justify-between border rounded-xl p-2">
                <div>{it.name} × {it.qty}</div>
                <div>₹{it.lineTotal}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-lg">
          <span className="font-semibold">Total</span>
          <span className="font-bold">₹{receipt.total}</span>
        </div>
        <div className="mt-4 flex justify-end">
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <div className="card flex flex-col gap-3">
      <img src={product.image} className="w-full h-48 object-cover rounded-xl" alt={product.name} />
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.description}</p>
      <div className="flex items-center justify-between mt-auto">
        <span className="font-bold">₹{product.price}</span>
        <button className="btn" onClick={() => dispatch(addToCart({ productId: product._id, qty: 1 }))}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

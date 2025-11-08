import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productsSlice";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container py-10">
      
      <div className="text-center md:text-left mb-8">
        <h2 className="text-3xl md:text-4xl font-bold">All Products</h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Browse our full collection of tech essentials.
        </p>
      </div>

      
      {status === "loading" && (
        <p className="text-center text-gray-700">Loading products...</p>
      )}

      {/* Grid */}
      <div className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        gap-6
      ">
        {items.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      {/* Empty */}
      {items.length === 0 && status !== "loading" && (
        <p className="text-center text-gray-500 mt-10">
          No products available.
        </p>
      )}
    </div>
  );
}

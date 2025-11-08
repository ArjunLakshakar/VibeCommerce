import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./store/productsSlice";
import { fetchCart } from "./store/cartSlice";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import ReceiptModal from "./components/ReceiptModal";

import { Routes, Route } from "react-router-dom";
import ProductsPage from "./pages/Products";
import AboutPage from "./pages/About";

export default function App() {
  const dispatch = useDispatch();
  const { items: products, status, error } = useSelector((s) => s.products);

  const [openCart, setOpenCart] = useState(false);
  const [openCheckout, setOpenCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCart());
  }, [dispatch]);

  return (
    <div>
      <Navbar onOpenCart={() => setOpenCart(true)} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <section id="featured" className="container my-12">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">Featured Products</h2>
                  <a
                    href="/products"
                    className="text-black font-medium hover:underline"
                  >
                    View All →
                  </a>
                </div>

                {status === "loading" && <p>Loading...</p>}
                {error && <p className="text-red-600">{error}</p>}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {products.slice(0, 4).map((p) => (
                    <ProductCard key={p._id} product={p} />
                  ))}
                </div>
              </section>
            </>
          }
        />

        {/* PRODUCTS PAGE */}
        <Route path="/products" element={<ProductsPage />} />

        {/* ABOUT PAGE */}
        <Route path="/about" element={<AboutPage />} />

      </Routes>


      {/* CART DRAWER */}
      <CartDrawer
        open={openCart}
        onClose={() => setOpenCart(false)}
        onCheckout={() => {
          setOpenCart(false);
          setOpenCheckout(true);
        }}
      />

      {/*  CHECKOUT MODAL */}
      <CheckoutModal
        open={openCheckout}
        onClose={() => setOpenCheckout(false)}
        onReceipt={(r) => setReceipt(r)}
      />

      {/*  RECEIPT MODAL */}
      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />

      {/*Footer */}
      <Footer />
    </div>
  );
}

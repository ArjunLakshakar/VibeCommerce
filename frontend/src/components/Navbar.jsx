import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ onOpenCart }) {
  const cart = useSelector((s) => s.cart);
  const [open, setOpen] = useState(false);

  const navLinkClass = "text-gray-700 hover:text-black text-base font-medium";
  const activeClass = "text-black font-semibold";

  return (
    <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
      <div className="container py-4 flex items-center justify-between">

        <Link to="/" className="text-2xl font-bold tracking-tight">
          VibeCommerce
        </Link>


        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <NavLink to="/" className={({ isActive }) => (isActive ? activeClass : navLinkClass)}>
            Home
          </NavLink>

          <NavLink to="/products" className={({ isActive }) => (isActive ? activeClass : navLinkClass)}>
            Products
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? activeClass : navLinkClass)}>
            About
          </NavLink>

          {/* <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink> */}
        </nav>


        <button
          onClick={onOpenCart}
          className="hidden xs:flex px-4 py-2 rounded-xl bg-black text-white hover:bg-gray-800"
        >
          Cart ({cart.items.length}) – ₹{cart.total}
        </button>

        {/* MOBILE SMALL CART ICON */}
        <button
          onClick={onOpenCart}
          className="xs:hidden text-2xl"
        >
          🛒
        </button>

        {/* MOBILE BURGER */}
        <button className="md:hidden text-3xl ml-3" onClick={() => setOpen(true)}>
          ☰
        </button>
      </div>

      {/*  MOBILE DRAWER */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setOpen(false)}
          ></div>

          {/* Drawer */}
          <div
            className="
              fixed top-0 right-0
              h-full
              w-[75%] sm:w-[50%]
              bg-white 
              z-50 
              shadow-2xl
              p-6 
              flex flex-col gap-6
              animate-slideLeft
              border-l border-gray-200
            "
          >
            {/* Drawer Header with Close + Price */}
            <div className="flex items-center justify-between mb-5">
              <button
                className="text-3xl"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>

              {/* Show Cart Total Same As Desktop */}
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenCart();
                }}
                className="px-3 py-2 rounded-lg bg-black text-white text-sm"
              >
                Cart ({cart.items.length}) – ₹{cart.total}
              </button>
            </div>

            {/* Navigation */}
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeClass : navLinkClass)}
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeClass : navLinkClass)}
            >
              Products
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeClass : navLinkClass)}
            >
              About
            </NavLink>

            {/* <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Contact
            </NavLink> */}
          </div>
        </>
      )}
    </header>
  );
}

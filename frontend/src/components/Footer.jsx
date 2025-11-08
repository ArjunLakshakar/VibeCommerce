import React from "react";

export default function Footer() {
  return (
    <footer className="border-t bg-white mt-12 py-10">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">

        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold mb-3">VibeCommerce</h3>
          <p className="text-gray-600">
            Premium tech shopping with a clean Shopify-inspired design.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h4 className="font-semibold mb-3">Shop</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="/products" className="hover:text-black">All Products</a></li>
            <li><a href="#" className="hover:text-black">New Arrivals</a></li>
            <li><a href="#" className="hover:text-black">Best Sellers</a></li>
            <li><a href="#" className="hover:text-black">Accessories</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="/about" className="hover:text-black">About Us</a></li>
            <li><a href="#" className="hover:text-black">Careers</a></li>
            <li><a href="#" className="hover:text-black">Blog</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-black">Contact</a></li>
            <li><a href="#" className="hover:text-black">Help Center</a></li>
            <li><a href="#" className="hover:text-black">Return Policy</a></li>
          </ul>
        </div>
      </div>

      <p className="text-center text-gray-500 text-sm mt-10">
        © {new Date().getFullYear()} VibeCommerce — All rights reserved.
      </p>
    </footer>
  );
}

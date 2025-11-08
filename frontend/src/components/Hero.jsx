import React from "react";

export default function Hero() {
  return (
    <section className="w-full bg-white">
      <div className="container py-16 flex flex-col md:flex-row items-center gap-10">

        {/* Left Text Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-bold leading-tight mb-5">
            Upgrade Your <span className="text-gray-700">Tech Lifestyle</span>
          </h1>
          <p className="text-gray-600 text-lg mb-6 max-w-lg mx-auto md:mx-0">
            Discover premium gadgets, smooth experience, and a polished Shopify-style UI built for modern shopping.
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="/products"
              className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition"
            >
              Shop Now
            </a>
            <a
              href="#featured"
              className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
            >
              Explore
            </a>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
            alt="Hero Banner"
            className="rounded-3xl shadow-lg w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}

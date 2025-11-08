import React from "react";

export default function About() {
  return (
    <div className="container py-12">

      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center md:text-left">
        About VibeCommerce
      </h1>

      <div className="
        flex 
        flex-col 
        md:flex-row 
        items-center 
        gap-10 
        mb-12
      ">
  
        <div className="flex-1 text-center md:text-left">
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            VibeCommerce is a modern online tech store delivering premium products 
            and a seamless Shopify-inspired shopping experience. We focus on 
            aesthetics, performance, and simplicity.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our mission is to make technology accessible, stylish, and fun to explore. 
            Every part of the shopping experience is crafted with attention to detail.
          </p>
        </div>

        
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1522199710521-72d69614c702"
            alt="About"
            className="
              rounded-3xl 
              shadow-lg 
              w-full 
              object-cover 
              max-h-[350px] 
              md:max-h-[450px]
            "
          />
        </div>
      </div>

     
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center md:text-left">
          Our Values
        </h2>

        <ul className="list-disc ml-6 space-y-3 text-gray-700 text-base md:text-lg">
          <li>Premium quality products</li>
          <li>Modern, minimal UI/UX</li>
          <li>Fast and intuitive shopping experience</li>
          <li>Customer-first service</li>
          <li>Honesty and transparency in everything we do</li>
        </ul>
      </div>
    </div>
  );
}

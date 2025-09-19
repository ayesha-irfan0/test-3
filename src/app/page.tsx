import Image from "next/image";
import React from "react";

const Home: React.FC = () => (
  <main className="relative h-[90vh] flex items-center justify-center text-center px-6">
    {/* Background Image */}
    <Image
      src="/ignite-hero.jpg"
      alt="Learning inspiration"
      fill
      className="object-cover opacity-40"
      priority
    />

    {/* Overlay Text */}
    <div className="relative z-10">
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
        Learn Without Limits
      </h1>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
        Ignite Academy empowers learners with bold ideas, cutting-edge skills,  
        and modern resources — built for tomorrow.
      </p>
      <button className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-lg hover:bg-yellow-300 transition">
        Start Learning
      </button>
    </div>
  </main>
);

export default Home;

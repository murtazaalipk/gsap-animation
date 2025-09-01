"use client"
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";


export default function Car() {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.from(cardRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power2.out",
      });
    }
  }, []);

  const handleMouseEnter = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1.05,
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1,
        boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  return (
    <div
      ref={cardRef}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden max-w-xs w-full p-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="w-full h-48 overflow-hidden">
        <Image
          src="/file.jpeg"
          alt="Car Image"
          width={400}
          height={192}
          className="object-cover w-full h-full"
          priority
        />
      </div>
      <div className="p-6 flex flex-col items-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2 tracking-tight">Tesla Model S</h2>
        <p className="text-gray-500 dark:text-gray-300 text-sm mb-4">Electric Luxury Sedan</p>
        <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-colors">View Details</button>
      </div>
    </div>
  );
}

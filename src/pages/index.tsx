"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export default function Home() {
  // Hero images for the right side slideshow
  const heroImages = ["/hero-image.png", "/hero2.png", "/hero3.png"];
  const [currentHero, setCurrentHero] = useState(0);

  // Auto change hero image every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <>
      <Navbar />
      <section className="relative bg-[url(/bacimg.jpeg)] bg-center bg-cover w-full h-screen flex items-center justify-center text-center font-mono">
        {/* Content on top */}
        <div className="z-10 flex flex-col items-center">
          <h1 className="font-bold text-white text-5xl font-Nunito drop-shadow-lg">
            Welcome to Zypher
          </h1>
          <p className="text-2xl text-black mt-5 drop-shadow-lg">
            Your one-stop solution for all your needs.
          </p>
          <button className="bg-[#7cfc0c] text-white px-6 py-3 rounded-lg mt-6 hover:bg-[#7cfc0c8a] transition">
            Shop Now
          </button>
        </div>

        {/* Hero image slideshow (right side) */}
        <div className="absolute right-20 bottom-20 w-[500px] h-[400px] ">
          {heroImages.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt={`Hero ${index}`}
              fill
              className={`object-contain transition-opacity duration-1000 ${
                index === currentHero ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 w-full h-[80vh] mt-5">
  {/* Left Column - New Arrivals */}
  <div className="relative flex items-center justify-center bg-black">
    <Image
      src="/jacket.jpeg" // replace with your image
      alt="New Arrivals"
      fill
      className="object-cover opacity-70"
    />
    <div className="absolute z-10 text-center text-white px-6">
      <h2 className="text-3xl  text-white">New Arrivals</h2>
      <p className="mt-2 text-md max-w-md mx-auto text-white">
        All our items are designed with US sizing in mind. Everything from
        hoodies to pants have been created to fit general US sizing.
      </p>
      <div className="flex gap-4 justify-center mt-6">
        <button className="px-6 py-2 bg-[#7cfc0c] text-black rounded hover:bg-[#7cfc0c8a]">
          Men
        </button>
        <button className="px-6 py-2 bg-[#7cfc0c] text-black rounded hover:bg-[#7cfc0c8a]">
          Women
        </button>
      </div>
    </div>
  </div>

  {/* Right Column - Accessories */}
  <div className="relative flex items-center justify-center bg-black">
    <Image
      src="/bag.jpeg" // replace with your image
      alt="Accessories"
      fill
      className="object-cover opacity-70"
    />
    <div className="absolute z-10 text-center text-white px-6">
      <h2 className="text-3xl  text-white text-shadow-black">Accessories</h2>
      <p className="mt-2 text-md max-w-md mx-auto text-white">
        This backpack features a side utility pouch, as well as a main zipper
        pocket. The bag also features an adjustable shoulder strap that lets
        you adjust the length to your size.
      </p>
      <div className="flex gap-4 justify-center mt-6">
        <button className="px-6 py-2 bg-[#7cfc0c] text-black rounded hover:bg-[#7cfc0c8a]">
          Men
        </button>
        <button className="px-6 py-2 bg-[#7cfc0c] text-black rounded hover:bg-[#7cfc0c8a]">
          Women
        </button>
      </div>
    </div>
  </div>
</section>
<section className="products-section my-10 px-6">
  {/* Header */}
  <div className="flex justify-between items-center mb-6">
    <h4 className="text-xl font-semibold">Apparel</h4>
    <a href="/products" className="text-sm font-medium text-gray-600 hover:text-black">
      VIEW ALL →
    </a>
  </div>

  {/* Product Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {/* Product Card 1 */}
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      <Image 
        src="/beanie.jpeg" 
        alt="Carhartt Beanie" 
        width={300} 
        height={300} 
        className="w-full h-auto object-contain"
      />
      <p className="mt-2 text-sm text-gray-600">Icon Carhartt Beanie</p>
    </div>

    {/* Product Card 2 */}
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      <Image 
        src="/hoodie.jpeg" 
        alt="Hoodie" 
        width={300} 
        height={300} 
        className="w-full h-auto object-contain"
      />
      <p className="mt-2 text-sm text-gray-600">Icon Hoodie</p>
    </div>

    {/* Product Card 3 */}
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      <Image 
        src="/long.jpeg" 
        alt="Long Sleeve" 
        width={300} 
        height={300} 
        className="w-full h-auto object-contain"
      />
      <p className="mt-2 text-sm text-gray-600">Icon Long Sleeve</p>
    </div>
  </div>
</section>
<section className="bg-gray-900 relative h-screen flex flex-col justify-center px-10 overflow-hidden">
  <h1 className="font-extrabold text-8xl text-white max-w-lg z-10 leading-tight">
    Build <br /> in style
  </h1>
  <button className="bg-white text-[#7cfc0c] px-6 py-3 rounded-lg mt-6 w-40 hover:bg-gray-800 transition z-10">
    Get Now
  </button>

  {/* 50% Off Circle */}
  <div className="absolute top-[130px] right-[510px] rounded-full bg-[#7cfc0c] w-24 h-24 flex items-center justify-center z-20">
    <h2 className="text-white font-extrabold text-lg text-center">50% Off</h2>
  </div>

  {/* T-shirt Image */}
  <Image
    src="/tshirt.png"
    alt="T-shirt"
    width={500}
    height={400}
    className="absolute right-10 top-20 object-contain z-10"
  />
</section>
{/*Newsletter */}

<section className="bg-gray-100 py-16 px-6 flex flex-col items-center text-center">
  <div className="max-w-2xl w-full bg-white p-10 rounded-3xl shadow-lg">
    <h3 className="text-5xl font-extrabold text-gray-900">Subscribe to our Newsletter</h3>
    <p className="mt-3 text-gray-600 text-lg">Get the latest updates and exclusive offers.</p>

    <div className="mt-6 flex w-full rounded-lg overflow-hidden border border-gray-300 shadow-sm">
      <input
        type="email"
        placeholder="Enter your email"
        className="flex-1 px-5 py-3 text-gray-800 focus:outline-none"
      />
      <button className="bg-[#7cfc0c] text-gray-900 px-6 py-3 font-semibold hover:bg-[#7cfc0caa] transition">
        Subscribe
      </button>
    </div>

    <Image
      src="/newsletter.jpg"
      alt="Newsletter"
      width={500}
      height={300}
      className="mt-8 mx-auto rounded-xl shadow-md"
    />
  </div>
</section>

<Footer />
    </>
  );
}

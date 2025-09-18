"use client";
import Link from "next/link";
import Navbar from "../components/navbar";
import Image from "next/image";
import Footer from "../components/footer"

export default function Arrivals() {
  return (
    <>
      <Navbar />

      {/* Full-width Background Images Side by Side */}
      <section className="flex flex-col md:flex-row w-full h-screen bg-black">
        
        {/* Left Background */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full bg-cover bg-center bg-[url('/half1.png')] border-r-5">
          <h1 className="absolute top-[70px] left-[60px] text-8xl font-extrabold text-white drop-shadow-lg">
            New
          </h1>
        </div>

        {/* Right Background */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full bg-cover bg-center bg-[url('/half2.jpeg')]">
          <h1 className="absolute top-[70px] left-[60px] text-8xl font-extrabold text-[#7cfc0c] drop-shadow-lg">
            Arrivals
          </h1>
        </div>
      </section>
     <section className="products-section my-10 px-6">
       {/* Header */}
       <div className="flex justify-between items-center mb-6">
         <h4 className="text-xl font-semibold">Accessories</h4>
         <a href="/products" className="text-sm font-medium text-gray-600 hover:text-black">
           VIEW ALL →
         </a>
       </div>
     
       {/* Product Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
         {/* Product Card 1 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/accessory1.jpeg" 
             alt="Carhartt Beanie" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">stylish earings</p>
         </div>
     
         {/* Product Card 2 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/accessory2.jpeg" 
             alt="Hoodie" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">icon sun glasses</p>
         </div>
     
         {/* Product Card 3 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/accessory3.jpeg" 
             alt="Long Sleeve" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">k-style baseball cap</p>
         </div>
       </div>
      <div className="flex justify-between items-center mb-6 mt-10">
         <h4 className="text-xl font-semibold">Bags</h4>
         <a href="/products" className="text-sm font-medium text-gray-600 hover:text-black">
           VIEW ALL →
         </a>
       </div>
     
       {/* Product Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 ">
         {/* Product Card 1 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/bag1.jpeg" 
             alt="Carhartt Beanie" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">Iconic cartoon crossbag</p>
         </div>
     
         {/* Product Card 2 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/bag2.jpeg" 
             alt="Hoodie" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">Supreme leather bag</p>
         </div>
     
         {/* Product Card 3 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/bag3.jpeg" 
             alt="Long Sleeve" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">Stylish heart hand bag</p>
         </div>
       </div>
        <div className="flex justify-between items-center mb-6 mt-10">
         <h4 className="text-xl font-semibold">T-shirts</h4>
         <a href="/products" className="text-sm font-medium text-gray-600 hover:text-black">
           VIEW ALL →
         </a>
       </div>
     
       {/* Product Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 ">
         {/* Product Card 1 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/shirt1.jpeg" 
             alt="Carhartt Beanie" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">Pramond work shirt</p>
         </div>
     
         {/* Product Card 2 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/shirt2.jpeg" 
             alt="Hoodie" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">stylish white shirt</p>
         </div>
     
         {/* Product Card 3 */}
         <div className="border rounded-lg p-4 hover:shadow-lg transition">
           <Image 
             src="/shirt3.jpeg" 
             alt="Long Sleeve" 
             width={300} 
             height={300} 
             className="w-full h-auto object-contain"
           />
           <p className="mt-2 text-sm text-gray-600">Baseball jersey</p>
         </div>
       </div>
     </section>
    <section className="offer my-16 px-6">
      <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="p-8 text-center md:text-left md:w-1/2">
          <h3 className="text-3xl font-bold text-white mb-4">Special Offer</h3>
          <p className="text-gray-300 mb-6 text-lg">
            Get <span className="font-semibold text-[#7cfc0c]">20% off</span> on your first purchase!
          </p>
          <Link
            href="/special-offer"
            className="inline-block bg-[#7cfc0c] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#6bba0a] transition"
          >
            Shop Now
          </Link>
        </div>

        {/* Image */}
        <div className="md:w-1/2">
          <Image
            src="/offer.png"
            alt="Special Offer"
            width={600}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
   <Footer />

    </>
  );
}

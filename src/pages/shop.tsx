"use client"
import Navbar from "../components/navbar";
import Image from "next/image";
import Footer from "../components/footer"


export default function Shop() {
    return(
        <>
        <Navbar />
    <section className="flex flex-col md:flex-row items-center justify-between w-full h-screen bg-white px-10 mt-10">
      {/* Left Content */}
      <div className="max-w-xl space-y-4">
        <p className="text-blue-500 font-semibold text-lg">Season Sale</p>
        <h1 className="text-5xl font-extrabold text-gray-900">
          Explore Our Exclusive Collection
        </h1>
        <p className="text-gray-600 text-lg">Min. 35–70% Off</p>

        <div className="flex gap-4 mt-6">
          <button className="bg-[#7cfc0c] text-white px-6 py-3 rounded-lg hover:bg-[#6bd30b] transition">
            Shop Now
          </button>
          <button className="border border-[#7cfc0c] text-[#7cfc0c] px-6 py-3 rounded-lg hover:bg-blue-50 transition">
            Read More
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div className="mt-8 md:mt-0">
        <Image
          src="/shop-hero.png"
          alt="Shop Banner"
          width={500}
          height={600}
          className="object-contain"
        />
      </div>
    </section>
<section className="py-16 px-6 max-w-7xl mx-auto">
  <h2 className="text-3xl font-bold mb-8 text-center">Best Sellers</h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
    {[
      { id: 1, src: "/product1.jpeg", name: "Boom Jacket", price: 45 },
      { id: 2, src: "/product2.jpeg", name: "Crop jacket", price: 30 },
      { id: 3, src: "/product3.jpeg", name: "Man 2piece Outfit", price: 20 },
      { id: 4, src: "/product4.jpeg", name: "Summer Outfit", price: 60 },
      { id: 5, src: "/product5.jpeg", name: "Golf longsleeve", price: 50 },
      { id: 6, src: "/product6.jpeg", name: " Man Tracksuit", price: 10 },
      { id: 7, src: "/product7.jpeg", name: "girls summer outfit", price: 70 },
      { id: 8, src: "/product8.jpeg", name: "Classy Jersey", price: 40 },
    ].map((product) => (
      <div key={product.id} className="bg-gray-100 rounded-xl p-4 text-center">
        <div className="w-full h-64 relative overflow-hidden rounded-lg">
          <Image
            src={product.src}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <p className="mt-2 font-semibold">{product.name}</p>
        <p className="text-red-500 font-bold">${product.price.toFixed(2)}</p>
        <button
          onClick={() => {
            const cartItems = JSON.parse(localStorage.getItem("cart") || "[]");
            const exists = cartItems.find((item: { id: number; }) => item.id === product.id);
            if (exists) {
              exists.qty += 1;
            } else {
              cartItems.push({ ...product, qty: 1 });
            }
            localStorage.setItem("cart", JSON.stringify(cartItems));
            alert(`${product.name} added to cart!`);
          }}
          className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
        >
          Add to Cart
        </button>
      </div>
    ))}
  </div>
</section>




      {/* 🏙️ Streetwear Essentials */}
      <section className="py-16 bg-gray-50 px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Streetwear Essentials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-64 rounded-xl overflow-hidden">
            <Image src="/hoodie1.png" alt="Hoodies" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <h3 className="text-white text-2xl font-bold">Hoodies</h3>
            </div>
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden">
            <Image src="/sneaker.jpeg" alt="Sneakers" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <h3 className="text-white text-2xl font-bold">Sneakers</h3>
            </div>
          </div>
        </div>
      </section>

<section className="py-20 bg-black text-white px-6 text-center relative overflow-hidden">
  {/* Graffiti splashes */}
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>
  <div className="graffiti-splash"></div>

  <h2 className="graffiti-text text-4xl font-extrabold mb-6 tracking-wide uppercase">
    Limited Edition Drops
  </h2>
  <p className="mb-12 text-gray-400 text-lg">
    Exclusive pieces – once they’re gone, they’re gone.
  </p>


  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    {/* Card 1 */}
    <div className="bg-gray-900 p-8 shadow-xl transform hover:scale-105 
      transition duration-300 clip-diagonal">
      <h3 className="text-xl font-semibold">Limited Tee</h3>
      <p className="mt-2 text-gray-400 text-sm">Minimal drop, high demand.</p>
    </div>

    {/* Card 2 */}
    <div className="bg-gray-900 p-8 shadow-xl transform hover:scale-105 
      transition duration-300 clip-hex">
      <h3 className="text-xl font-semibold">Graffiti Hoodie</h3>
      <p className="mt-2 text-gray-400 text-sm">Bold street art inspired.</p>
    </div>

    {/* Card 3 */}
    <div className="bg-gray-900 p-8 shadow-xl transform hover:scale-105 
      transition duration-300 clip-angle">
      <h3 className="text-xl font-semibold">Street Cap</h3>
      <p className="mt-2 text-gray-400 text-sm">Everyday essential, unique twist.</p>
    </div>
  </div>
</section>


      {/* 📸 Lookbook */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Style The Look</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="relative h-72 rounded-xl overflow-hidden">
            <Image src="/casual.jpeg" alt="Casual" fill className="object-cover" />
            <div className="absolute bottom-0 w-full bg-black/60 text-white text-center p-2">
              Casual Fit
            </div>
          </div>
          <div className="relative h-72 rounded-xl overflow-hidden">
            <Image src="/night.jpeg" alt="Night Out" fill className="object-cover" />
            <div className="absolute bottom-0 w-full bg-black/60 text-white text-center p-2">
              Night Out
            </div>
          </div>
                    <div className="relative h-72 rounded-xl overflow-hidden">
            <Image src="/techno.jpeg" alt="Techno Outfit" fill className="object-cover" />
            <div className="absolute bottom-0 w-full bg-black/60 text-white text-center p-2">
              Techno street
            </div>
          </div>
            <div className="relative h-72 rounded-xl overflow-hidden">
            <Image src="/party.jpeg" alt="Night Out" fill className="object-cover" />
            <div className="absolute bottom-0 w-full bg-black/60 text-white text-center p-2">
              Party Wear
            </div>
          </div>
        </div>
      </section>

      {/* ⭐ Customer Favorites */}
    <section className="py-20 bg-gray-900 text-white px-6 relative">
  <h2 className="text-4xl font-extrabold mb-12 text-center tracking-wide uppercase">
    Customer Favorites
  </h2>

  <div className="flex gap-8 overflow-x-scroll scrollbar-hide">
    {/* Card 1 */}
    <div className="relative bg-gray-800 shadow-lg min-w-[260px] p-4 
      transform hover:scale-105 transition duration-300 clip-card-1">
      <Image src="/customer1.jpeg" alt="Customer" width={260} height={320} 
        className="w-full h-[320px] object-cover" />
      <p className="mt-4 text-sm italic">“Best hoodie I own!” ⭐⭐⭐⭐⭐</p>
    </div>

    {/* Card 2 */}
    <div className="relative bg-gray-800 shadow-lg min-w-[260px] p-4 
      transform hover:scale-105 transition duration-300 clip-card-2">
      <Image src="/customer2.jpeg" alt="Customer" width={260} height={320} 
        className="w-full h-[320px] object-cover" />
      <p className="mt-4 text-sm italic">“Love the fit and style.” ⭐⭐⭐⭐⭐</p>
    </div>

    {/* Card 3 */}
    <div className="relative bg-gray-800 shadow-lg min-w-[260px] p-4 
      transform hover:scale-105 transition duration-300 clip-card-3">
      <Image src="/customer3.jpeg" alt="Customer" width={260} height={320} 
        className="w-full h-[320px] object-cover" />
      <p className="mt-4 text-sm italic">“Quality and comfort in one.” ⭐⭐⭐⭐⭐</p>
    </div>
    {/* Card 4 */}
    <div className="relative bg-gray-800 shadow-lg min-w-[260px] p-4
      transform hover:scale-105 transition duration-300 clip-card-1">
      <Image src="/customer4.jpeg" alt="Customer" width={260} height={320}
        className="w-full h-[320px] object-cover" />
      <p className="mt-4 text-sm italic">“Stylish and sustainable.” ⭐⭐⭐⭐⭐</p>
    </div>
  </div>
</section>


      {/* 🚀 CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-[#7cfc0c] to-gray-500 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Join the Zypher Movement</h2>
        <p className="mb-6">Exclusive drops, early access, and streetwear culture straight to your inbox.</p>
        <form className="flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-l-lg text-black"
          />
          <button className="bg-black px-6 py-2 rounded-r-lg font-bold hover:bg-gray-800">
            Subscribe
          </button>
        </form>
      </section>
    <Footer />
        </>
    );
}
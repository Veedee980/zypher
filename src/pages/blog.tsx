"use client";

import Navbar from "../components/navbar";
import Image from "next/image";
import Footer from "../components/footer";
import Link from "next/link"

export default function Blog() {
  const featuredPosts = [
    { 
      title: "Streetwear Trends 2025", 
      img: "/trends.jpeg", 
      snippet: "Explore the latest streetwear trends shaping urban fashion this year.", 
      link: "/blog/streetwear-trends-2025" 
    },
    { 
      title: "Behind the Zypher Collection", 
      img: "/process.jpeg", 
      snippet: "A look into the inspiration and design process of our limited drops.", 
      link: "/blog/behind-zypher-collection" 
    },
  ];

  const posts = [
    { title: "Top 10 Hoodies", img: "/blog1.jpeg", snippet: "Our top picks for hoodies this season.", link: "/blog/top-10-hoodies" },
    { title: "Streetwear Accessories", img: "/accessories.jpeg", snippet: "Caps, backpacks, and more to complete your look.", link: "/blog/streetwear-accessories" },
    { title: "Sustainable Fashion Tips", img: "/tips.jpeg", snippet: "How to stay stylish while being eco-conscious.", link: "/blog/sustainable-fashion-tips" },
    { title: "Mix & Match Outfits", img: "/mix.jpeg", snippet: "Learn how to combine pieces for unique streetwear styles.", link: "/blog/mix-match-outfits" },
    // add more posts here
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[url('/blog-hero.jpeg')] bg-cover bg-center h-screen flex items-center justify-center relative">
        <div className="bg-black/50 w-full h-full absolute top-0 left-0"></div>
        <h1 className="text-white text-5xl font-bold relative z-10 text-center px-4">
          Our Blog
        </h1>
      </section>

      {/* Featured Posts */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {featuredPosts.map((post, idx) => (
            <a key={idx} href={post.link} className="group relative rounded-xl overflow-hidden shadow-lg">
              <div className="w-full h-96 relative">
                <Image src={post.img} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-6">
                <h3 className="text-2xl font-bold">{post.title}</h3>
                <p className="mt-2 text-sm">{post.snippet}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* All Blog Posts */}
      <section className="py-20 px-6 max-w-7xl mx-auto bg-gray-50">
        <h2 className="text-3xl font-bold mb-12 text-center">All Posts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <a key={idx} href={post.link} className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition">
              <div className="w-full h-64 relative">
                <Image src={post.img} alt={post.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold">{post.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{post.snippet}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Stay Updated</h2>
        <p className="text-gray-700 text-lg mb-8">
          Subscribe to our newsletter to get the latest drops and blog updates.
        </p>
        <Link
          href="/subscribe"
          className="bg-[#7cfc0c] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#6bba0a] transition"
        >
          Subscribe Now
        </Link>
      </section>
      <Footer />
    </>
  );
}

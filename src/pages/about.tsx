"use client";

import Navbar from "../components/navbar";
import Image from "next/image";
import Footer from "../components/footer";
import Link from "next/link"

export default function About() {
  const team = [
    { name: "Alex Johnson", role: "Founder & Designer", img: "/alex.jpeg" },
    { name: "Maria Lopez", role: "Marketing Lead", img: "/maria.jpeg" },
    { name: "Liam Smith", role: "Product Manager", img: "/liam.jpeg" },
  ];

  const gallery = [
    "/gallery1.jpeg",
    "/gallery2.jpeg",
    "/gallery3.jpeg",
    "/gallery4.jpeg",
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[url('/about-hero.jpeg')] bg-cover bg-center h-screen flex items-center justify-center relative">
        <div className="bg-black/50 w-full h-full absolute top-0 left-0"></div>
        <h1 className="text-white text-5xl font-bold relative z-10 text-center px-4">
          About Us
        </h1>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Our Story</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          At Zypher, we believe in blending streetwear style with unique 
          limited edition designs. Each piece is crafted with care, inspired 
          by creativity and urban culture. Our mission is to bring bold, 
          expressive fashion to everyone who wants to stand out.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-4">
          From hoodies to caps, our collections are designed to make a statement. 
          We’re not just selling clothes—we’re sharing a lifestyle, a culture, 
          and a way to express yourself through fashion.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Mission & Vision</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To empower individuals to express themselves boldly through 
              limited edition streetwear. Every piece reflects creativity, 
              authenticity, and a passion for urban culture.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be a global streetwear brand known for its unique drops, 
              strong community, and commitment to sustainable, high-quality fashion.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-gray-100 rounded-xl p-6">
              <div className="w-full h-64 relative overflow-hidden rounded-lg mb-4">
                <Image src={member.img} alt={member.name} fill className="object-cover" />
              </div>
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-6 bg-gray-50 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Our Collections in Action</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {gallery.map((img, idx) => (
            <div key={idx} className="w-full h-48 relative overflow-hidden rounded-lg">
              <Image src={img} alt={`Gallery ${idx}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Join the Movement</h2>
        <p className="text-gray-700 text-lg mb-8">
          Explore our latest drops and express yourself through bold, limited edition streetwear.
        </p>
        <Link
          href="/shop"
          className="bg-[#7cfc0c] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#6bba0a] transition"
        >
          Shop Now
        </Link>
      </section>
      <Footer />
    </>
  );
}

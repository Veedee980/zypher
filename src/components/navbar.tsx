"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaStore, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/arrivals", label: "New Arrivals" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50  px-6 py-3 flex items-center justify-between">
      {/* Logo */}
      <Link href="/" className="flex items-center space-x-2">
        <Image src="/zypher.png" alt="Zypher Logo" width={110} height={55} />
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden md:flex bg-[#1c1c1c] rounded-full px-6 py-2 space-x-8 shadow-inner">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`px-3 py-1 rounded-full transition ${
                pathname === link.href
                  ? "bg-[#7cfc0c] text-black font-semibold"
                  : "text-gray-300 hover:text-[#7cfc0c]"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right Button (Desktop Only) */}
      <Link
        href="/cart"
        className="hidden md:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-[#7cfc0c] text-white px-5 py-2 rounded-full shadow-md hover:opacity-90 transition"
      >
        <FaStore />
        Cart
      </Link>

      {/* Hamburger Button */}
      <button
        className="md:hidden text-white text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#1c1c1c] shadow-lg rounded-b-xl md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block px-4 py-2 rounded-lg transition ${
                    pathname === link.href
                      ? "bg-[#7cfc0c] text-black font-semibold"
                      : "text-gray-300 hover:text-[#7cfc0c]"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/cart"
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-[#7cfc0c] text-white px-5 py-2 rounded-full shadow-md hover:opacity-90 transition"
                onClick={() => setMenuOpen(false)}
              >
                <FaStore />
                Cart
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

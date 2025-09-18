import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* About Section */}
        <div>
          <h4 className="text-white text-2xl font-bold mb-4">Zypher</h4>
          <p className="text-gray-400 text-sm">
            Build in style with our exclusive streetwear. Stay updated with the latest collections and offers.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="text-white font-semibold mb-4">Quick Links</h5>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link href="/" className="hover:text-[#7cfc0c] transition">Home</Link></li>
            <li><Link href="/arrival" className="hover:text-[#7cfc0c] transition">New Arrivals</Link></li>
            <li><Link href="/shop" className="hover:text-[#7cfc0c] transition">Shop</Link></li>
            <li><Link href="/about" className="hover:text-[#7cfc0c] transition">About</Link></li>
            <li><Link href="/blog" className="hover:text-[#7cfc0c] transition">Blog</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h5 className="text-white font-semibold mb-4">Support</h5>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-[#7cfc0c] transition">FAQs</a></li>
            <li><a href="#" className="hover:text-[#7cfc0c] transition">Shipping</a></li>
            <li><a href="#" className="hover:text-[#7cfc0c] transition">Returns</a></li>
            <li><a href="#" className="hover:text-[#7cfc0c] transition">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter & Socials */}
        <div>
          <h5 className="text-white font-semibold mb-4">Stay Connected</h5>
          <p className="text-gray-400 text-sm mb-4">Subscribe for updates and exclusive offers.</p>
          <div className="flex mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-lg flex-1 focus:outline-none text-gray-900"
            />
            <button className="bg-[#7cfc0c] px-4 py-2 rounded-r-lg font-semibold hover:bg-[#7cfc0caa] transition">
              Subscribe
            </button>
          </div>
          <div className="flex space-x-4 mt-4">
            <Link href="#" className="hover:text-[#7cfc0c] transition"><FaFacebookF /></Link>
            <Link href="#" className="hover:text-[#7cfc0c] transition"><FaTwitter /></Link>
            <Link href="#" className="hover:text-[#7cfc0c] transition"><FaInstagram /></Link>
            <Link href="#" className="hover:text-[#7cfc0c] transition"><FaLinkedinIn /></Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Zypher. All rights reserved.
      </div>
    </footer>
  );
}

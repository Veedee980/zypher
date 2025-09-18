"use client";
import Navbar from "../components/navbar";
import Image from "next/image";
import { useState } from "react";

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Man jacket", price: 45, qty: 1, img: "/product1.jpeg" },
    { id: 2, name: "Crop jacket", price: 30, qty: 2, img: "/product2.jpeg" },
    { id: 3, name: "Man 2piece Outfit", price: 20, qty: 1, img: "/product3.jpeg" },
  ]);

  const handleQtyChange = (id: number, qty: string) => {
    setCartItems(prev =>
      prev.map(item => (item.id === id ? { ...item, qty: parseInt(qty) || 1 } : item))
    );
  };

  const handleRemove = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <Navbar />

      {/* Hero / Title */}
      <section className="bg-black text-white h-64 flex items-center justify-center relative">
        <h1 className="text-4xl font-bold">Your Cart</h1>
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
</section>

      {/* Cart Items */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        {cartItems.length === 0 ? (
          <p className="text-center text-gray-700 text-xl">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Cart Items Table */}
            <div className="md:col-span-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="py-2">Product</th>
                    <th className="py-2">Price</th>
                    <th className="py-2">Quantity</th>
                    <th className="py-2">Total</th>
                    <th className="py-2">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map(item => (
                    <tr key={item.id} className="border-b border-gray-200">
                      <td className="py-4 flex items-center gap-4">
                        <div className="w-24 h-24 relative rounded-lg overflow-hidden">
                          <Image src={item.img} alt={item.name} fill className="object-cover" />
                        </div>
                        <span>{item.name}</span>
                      </td>
                      <td className="py-4">${item.price.toFixed(2)}</td>
                      <td className="py-4">
                        <input
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={e => handleQtyChange(item.id, e.target.value)}
                          className="w-16 p-1 border rounded text-center"
                        />
                      </td>
                      <td className="py-4">${(item.price * item.qty).toFixed(2)}</td>
                      <td className="py-4">
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="text-red-500 font-semibold hover:underline"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cart Summary */}
            <div className="bg-gray-100 p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-6">Order Summary</h3>
              <p className="text-gray-700 mb-2">
                Subtotal: <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </p>
              <p className="text-gray-700 mb-6">
                Shipping: <span className="font-semibold">Free</span>
              </p>
              <p className="text-gray-700 mb-6">
                Total: <span className="font-bold text-lg">${totalPrice.toFixed(2)}</span>
              </p>
              <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

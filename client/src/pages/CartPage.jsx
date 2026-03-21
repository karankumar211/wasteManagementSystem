import React from "react";
import Navbar from "../components/Navbar";
import { useCart } from "./CartContext";

const CartPage = () => {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div>
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white p-4 mb-4 rounded shadow">
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain"
                  />
                  <span className="font-semibold">{item.title}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span>${item.price.toFixed(2)}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:underline">
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="text-right text-2xl font-bold mt-6">
              Total: ${total.toFixed(2)}
            </div>
            <button className="bg-green-500 text-white px-6 py-2 rounded mt-4 float-right hover:bg-green-600">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartPage;

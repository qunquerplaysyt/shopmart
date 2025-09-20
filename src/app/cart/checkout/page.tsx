"use client";

import ProtectedRoute from "@/_components/ProtectedRoute";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";
import Cookies from "js-cookie";

export default function CheckoutPage() {
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const router = useRouter();

  async function handleConfirm() {
    if (!details.trim() || !phone.trim() || !city.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    const token = Cookies.get("token");
    if (!token) {
      toast.error("You must be logged in to checkout");
      return;
    }

    try {
      // ✅ Step 1: Get your cart ID
      const cartRes = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token },
      });

      const cartId = cartRes.data?.data?._id;
      if (!cartId) {
        toast.error("Cart not found");
        return;
      }

      // ✅ Step 2: Create Stripe session with return URL in body
      const stripeRes = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
        {
          shippingAddress: {
            details,
            phone,
            city,
          },
          url: "http://localhost:3000", // 👈 return to homepage after payment
        },
        {
          headers: { token },
        }
      );

      const redirectUrl = stripeRes.data?.session?.url;
      if (redirectUrl) {
        window.location.href = redirectUrl;
      } else {
        toast.error("Stripe session URL not found");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      toast.error("Failed to complete checkout");
    }
  }

  return (
    <ProtectedRoute>
      <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md text-gray-900 dark:text-white">
        <h1 className="text-2xl font-bold mb-6 text-center">🧾 Checkout</h1>

        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Details</label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Apartment 5B, Nile Tower"
              rows={3}
              className="w-full px-4 py-2 rounded bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+201234567890"
              className="w-full px-4 py-2 rounded bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Cairo"
              className="w-full px-4 py-2 rounded bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700"
            />
          </div>

          <button
            type="button"
            className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition"
            onClick={handleConfirm}
          >
            Confirm & Pay
          </button>
        </form>
      </div>
    </ProtectedRoute>
  );
}

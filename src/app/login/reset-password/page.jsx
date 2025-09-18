"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RequestResetPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await axios.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", { email });
      toast.success("Reset code sent to your email");
      localStorage.setItem("resetEmail", email);
      router.push("/login/reset-password/verify");
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Something went wrong";
      toast.error(message);
      console.error("❌ Reset email error:", error?.response?.data || error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <form onSubmit={handleSubmit} className="bg-gray-950 border border-gray-700 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-blue-400 text-center">🔐 Reset Your Password</h1>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 mb-6 bg-gray-800 border border-gray-600 rounded"
        />
        <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold">
          Send Reset Code
        </button>
      </form>
    </div>
  );
}

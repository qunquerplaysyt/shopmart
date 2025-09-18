"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function handleRegister(e) {
    e.preventDefault();

    try {
      const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", {
        name,
        email,
        password,
        phone,
      });

      toast.success("Account created successfully");
      router.push("/login");
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Registration failed";
      toast.error(message);
      console.error("❌ Register error:", error?.response?.data || error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <form onSubmit={handleRegister} className="bg-gray-950 border border-gray-700 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-yellow-400">📝 Create Account</h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-3 mb-4 bg-gray-800 border border-gray-600 rounded"
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 mb-4 bg-gray-800 border border-gray-600 rounded"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full p-3 mb-4 bg-gray-800 border border-gray-600 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 mb-6 bg-gray-800 border border-gray-600 rounded"
        />

        <button type="submit" className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 rounded text-black font-semibold">
          Register
        </button>
      </form>
    </div>
  );
}

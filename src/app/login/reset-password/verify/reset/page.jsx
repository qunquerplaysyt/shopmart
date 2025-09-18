"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function FinalResetPage() {
  const [newPassword, setNewPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("resetEmail");
    const code = localStorage.getItem("resetCode");
    if (!email || !code) router.push("/login/reset-password");
  }, []);

  async function handleReset(e) {
    e.preventDefault();

    const email = localStorage.getItem("resetEmail");

    try {
      await axios.put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", {
        email,
        newPassword,
      });
      toast.success("Password reset successful");
      localStorage.removeItem("resetEmail");
      localStorage.removeItem("resetCode");
      router.push("/login");
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Reset failed";
      toast.error(message);
      console.error("❌ Final reset error:", error?.response?.data || error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <form onSubmit={handleReset} className="bg-gray-950 border border-gray-700 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-purple-400 text-center">🔒 Set New Password</h1>
        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          className="w-full p-3 mb-6 bg-gray-800 border border-gray-600 rounded"
        />
        <button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded text-white font-semibold">
          Reset Password
        </button>
      </form>
    </div>
  );
}


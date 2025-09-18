"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function VerifyCodePage() {
  const [code, setCode] = useState("");
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("resetEmail");
    if (!email) router.push("/login/reset-password");
  }, []);

  async function handleVerify(e) {
    e.preventDefault();

    try {
      await axios.post("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", {
        resetCode: code,
      });
      toast.success("Code verified");
      localStorage.setItem("resetCode", code);
      router.push("/login/reset-password/verify/reset");
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Invalid code";
      toast.error(message);
      console.error("❌ Code verification error:", error?.response?.data || error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <form onSubmit={handleVerify} className="bg-gray-950 border border-gray-700 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-green-400 text-center">🔑 Enter Verification Code</h1>
        <input
          type="text"
          placeholder="Enter 6-digit code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
          className="w-full p-3 mb-6 bg-gray-800 border border-gray-600 rounded"
        />
        <button type="submit" className="w-full py-3 bg-green-600 hover:bg-green-700 rounded text-white font-semibold">
          Verify Code
        </button>
      </form>
    </div>
  );
}

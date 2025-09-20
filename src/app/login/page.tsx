"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        { email, password }
      );

      Cookies.set("token", data.token);
      router.push("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white px-4">
      <form
        onSubmit={handleLogin}
        className="bg-gray-950 border border-gray-700 p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold mb-6 text-green-500 text-center">
          Welcome Back
        </h1>

        {error && (
          <p className="text-red-400 mb-4 text-center font-medium">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 mb-4 bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 mb-6 bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-green-600 hover:bg-green-700 transition-colors rounded text-white font-semibold"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="mt-6 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => router.push("/login/reset-password")}
            className="text-sm font-medium text-blue-400 hover:text-blue-500 underline"
          >
            Forgot your password?
          </button>

          <button
            type="button"
            onClick={() => router.push("/login/register")}
            className="text-sm font-medium text-yellow-400 hover:text-yellow-500 underline"
          >
            Don't have an account? Sign up
          </button>
        </div>
      </form>
    </div>
  );
}

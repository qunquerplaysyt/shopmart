"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import ProtectedRoute from "@/_components/ProtectedRoute";
import toast from "react-hot-toast";
import Link from "next/link";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          axios.get("https://ecommerce.routemisr.com/api/v1/categories"),
          axios.get("https://ecommerce.routemisr.com/api/v1/products"),
        ]);
        setCategories(catRes.data.data || []);
        setProducts(prodRes.data.data || []);
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          console.error("❌ Fetch error:", err.response?.data || err.message);
        } else {
          console.error("❌ Unexpected error:", err);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  async function addToCart(productId: string) {
    const token = Cookies.get("token");
    try {
      await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers: { token: token || "" } }
      );
      toast.success("✅ Added to cart!");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        console.error("❌ Add to cart failed:", err.response?.data || err.message);
      } else {
        console.error("❌ Unexpected error:", err);
      }
      toast.error("Failed to add to cart");
    }
  }

  async function addToWishlist(productId: string) {
    const token = Cookies.get("token");
    try {
      await axios.post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { productId },
        { headers: { token: token || "" } }
      );
      toast.success("❤️ Added to wishlist!");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        console.error("❌ Wishlist error:", err.response?.data || err.message);
      } else {
        console.error("❌ Unexpected error:", err);
      }
      toast.error("Failed to add to wishlist");
    }
  }

  const productsByCategory = categories
    .map((cat: any) => {
      const filtered = products.filter((prod: any) => prod.category._id === cat._id);
      return filtered.length > 0 ? { ...cat, products: filtered } : null;
    })
    .filter(Boolean);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-6 py-10 text-gray-900 dark:text-white">
        <h1 className="text-3xl font-bold mb-8 text-center">Shop by Category</h1>
        {loading ? (
          <p className="text-center mt-10 text-lg">Loading...</p>
        ) : (
          productsByCategory.map((cat: any) => (
            <div key={cat._id} className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 border-b pb-2">{cat.name}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {cat.products.map((prod: any) => {
                  const price = prod.priceAfterDiscount ?? prod.price ?? 0;

                  return (
                    <div
                      key={prod.id}
                      className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition min-h-[500px] flex flex-col justify-between"
                    >
                      <Link href={`/products/${prod.id}`}>
                        <div className="w-full h-80 flex items-center justify-center bg-white dark:bg-gray-800 rounded-md overflow-hidden cursor-pointer">
                          <img
                            src={prod.imageCover}
                            alt={prod.title}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      </Link>
                      <p className="text-center mt-4 text-sm font-medium text-gray-800 dark:text-white line-clamp-2">
                        {prod.title}
                      </p>
                      <p className="text-center text-sm font-semibold text-green-700 dark:text-green-400 mt-1">
                        ${price}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 text-yellow-500 text-sm">
                          <span>⭐</span>
                          <span>{prod.ratingsAverage?.toFixed(1) || "0.0"}</span>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-col gap-2">
                        <button
                          className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                          onClick={() => addToCart(prod.id)}
                        >
                          Add to Cart
                        </button>
                        <button
                          className="bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                          onClick={() => addToWishlist(prod.id)}
                        >
                          Add to Wishlist
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </ProtectedRoute>
  );
}

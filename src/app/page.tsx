"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import Link from "next/link";

export default function Page() {
  const router = useRouter();
  const [products, setProducts] = useState([]);

  // 🔐 Redirect to login if no token
  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  // 📦 Fetch products with session cache
  useEffect(() => {
    const cachedProducts = sessionStorage.getItem("products");

    if (cachedProducts) {
      setProducts(JSON.parse(cachedProducts));
    } else {
      async function getAllProduct() {
        try {
          const { data } = await axios.get(
            "https://ecommerce.routemisr.com/api/v1/products"
          );
          setProducts(data.data);
          sessionStorage.setItem("products", JSON.stringify(data.data));
        } catch (error) {
          console.error(error);
          setProducts([]);
        }
      }
      getAllProduct();
    }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 dark:from-gray-900 dark:to-gray-800 text-white">
      {/* 🛍️ Hero Section */}
      <div className="flex items-center justify-center py-20 px-6 text-center">
        <div className="max-w-xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            Shop at a Press of a Finger
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-8">
            Discover the latest products, brands, and deals—all in one place.
          </p>
          <a
            href="/products"
            className="inline-block px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition"
          >
            Start Shopping
          </a>
        </div>
      </div>

      {/* 🧱 Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 px-6 pb-12">
        {products.map((pro: any) => {
          const price = pro.priceAfterDiscount ?? pro.price ?? 0;

          return (
            <div
              key={pro.id}
              className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between"
            >
              <Link href={`/products/${pro.id}`}>
                <div className="w-full h-80 flex items-center justify-center bg-white dark:bg-gray-800 rounded-md overflow-hidden cursor-pointer">
                  <img
                    src={pro.imageCover}
                    alt={pro.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </Link>
              <p className="text-center mt-4 text-sm font-medium text-gray-800 dark:text-white line-clamp-2">
                {pro.title}
              </p>
              <p className="text-center text-sm font-semibold text-green-700 dark:text-green-400 mt-1">
                ${price}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                  onClick={() => addToCart(pro.id)}
                >
                  Add to Cart
                </button>
                <button
                  className="bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                  onClick={() => addToWishlist(pro.id)}
                >
                  Add to Wishlist
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

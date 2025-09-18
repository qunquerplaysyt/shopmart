"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

type Product = {
  id: string;
  title: string;
  description: string;
  imageCover: string;
  price?: number;
  priceAfterDiscount?: number;
  ratingsAverage?: number;
  category?: { name: string };
  brand?: { name: string };
};

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
        setProduct(res.data.data);
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          console.error("❌ Product fetch failed:", err.response?.data || err.message);
        } else {
          console.error("❌ Unexpected error:", err);
        }
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProduct();
  }, [id]);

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

  if (loading) {
    return <p className="text-center mt-10 text-white">Loading product...</p>;
  }

  if (!product) {
    return <p className="text-center mt-10 text-red-500">Product not found.</p>;
  }

  const price = product.priceAfterDiscount ?? product.price ?? 0;

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Product Image */}
        <div className="w-full h-[400px] bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden">
          <img
            src={product.imageCover}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold">{product.title}</h1>

          <p className="text-sm text-gray-300">
            Category: <span className="text-white">{product.category?.name || "N/A"}</span> <br />
            Brand: <span className="text-white">{product.brand?.name || "N/A"}</span>
          </p>

          <p className="text-green-400 text-xl font-bold">{price} EGP</p>

          <div className="flex items-center gap-2 text-yellow-400 text-sm">
            <span>⭐</span>
            <span>{product.ratingsAverage?.toFixed(1) || "0.0"}</span>
          </div>

          <p className="text-sm text-gray-400">{product.description}</p>

          <div className="flex gap-4 mt-6">
            <button
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded transition"
              onClick={() => addToCart(product.id)}
            >
              + Add to Cart
            </button>
            <button
              className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-2 rounded transition"
              onClick={() => addToWishlist(product.id)}
            >
              ❤️ Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

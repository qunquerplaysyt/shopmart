"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cachedProducts = sessionStorage.getItem("products");

    if (cachedProducts) {
      setProducts(JSON.parse(cachedProducts));
      setLoading(false);
    } else {
      async function fetchProducts() {
        try {
          const response = await axios.get("https://ecommerce.routemisr.com/api/v1/products");
          const productData = response.data.data;
          setProducts(productData);
          sessionStorage.setItem("products", JSON.stringify(productData));
        } catch (err: any) {
          setError(err.response?.data?.message || "Failed to fetch products");
        } finally {
          setLoading(false);
        }
      }

      fetchProducts();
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
    } catch (err: any) {
      toast.error("❌ Failed to add to cart");
      console.error("Add to cart error:", err.response?.data || err.message);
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
    } catch (err: any) {
      toast.error("❌ Failed to add to wishlist");
      console.error("Wishlist error:", err.response?.data || err.message);
    }
  }

  if (loading) return <p className="text-center mt-10">Loading products...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {products.map((product: any) => {
        const price = product.priceAfterDiscount ?? product.price ?? 0;

        return (
          <div
            key={product.id}
            className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <Link href={`/products/${product.id}`}>
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded cursor-pointer">
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="object-cover w-full h-full"
                />
              </div>
            </Link>
            <h2 className="mt-3 text-sm font-semibold text-gray-800 dark:text-white line-clamp-2">
              {product.title}
            </h2>
            <p className="text-green-600 font-bold text-sm mt-1">${price}</p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                onClick={() => addToCart(product.id)}
              >
                Add to Cart
              </button>
              <button
                className="bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                onClick={() => addToWishlist(product.id)}
              >
                Add to Wishlist
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

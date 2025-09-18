"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import ProtectedRoute from "@/_components/ProtectedRoute";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type CartItem = {
  _id: string;
  count: number;
  price?: number;
  product: {
    _id: string;
    title: string;
    price?: number;
    priceAfterDiscount?: number;
    imageCover: string;
  };
};

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  async function fetchCart() {
    const token = Cookies.get("token");
    try {
      const res = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token: token || "" },
      });
      const cartData = res.data.data;
      setCartItems(cartData.products || []);
      setTotalPrice(cartData.totalCartPrice || 0);
    } catch (error: any) {
      console.error("❌ Fetch cart failed:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateQuantity(productId: string, newCount: number) {
    if (newCount < 1) return;
    const token = Cookies.get("token");
    try {
      const res = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count: newCount },
        { headers: { token: token || "" } }
      );
      const cartData = res.data.data;
      setCartItems(cartData.products || []);
      setTotalPrice(cartData.totalCartPrice || 0);
      toast.success("Quantity updated");
    } catch (error: any) {
      console.error("❌ Update quantity failed:", error.response?.data || error.message);
      toast.error("Failed to update quantity");
    }
  }

  async function deleteItem(productId: string) {
    const token = Cookies.get("token");
    try {
      const res = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { headers: { token: token || "" } }
      );
      const cartData = res.data.data;
      setCartItems(cartData.products || []);
      setTotalPrice(cartData.totalCartPrice || 0);
      toast.success("Item removed");
    } catch (error: any) {
      console.error("❌ Delete item failed:", error.response?.data || error.message);
      toast.error("Failed to remove item");
    }
  }

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6">🛒 Shopping Cart</h1>

        {loading ? (
          <p>Loading cart...</p>
        ) : cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => {
              const rawPrice =
                item.price ??
                item.product?.priceAfterDiscount ??
                item.product?.price;
              const price =
                typeof rawPrice === "number" && rawPrice > 0 ? rawPrice : 0;

              return (
                <div
                  key={item._id}
                  className="border-b border-gray-300 dark:border-gray-700 py-4 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-30 h-40 object-contain rounded-md bg-gray-100 dark:bg-gray-800"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-base">{item.product.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ${price.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        className="px-2 py-1 bg-gray-200 dark:bg-gray-800 rounded text-sm"
                        onClick={() =>
                          updateQuantity(item.product._id, item.count - 1)
                        }
                      >
                        −
                      </button>
                      <span className="text-sm font-medium">{item.count}</span>
                      <button
                        className="px-2 py-1 bg-gray-200 dark:bg-gray-800 rounded text-sm"
                        onClick={() =>
                          updateQuantity(item.product._id, item.count + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <p className="text-sm font-semibold">
                        ${(item.count * price).toFixed(2)}
                      </p>
                      <button
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                        onClick={() => deleteItem(item.product._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-6 text-lg font-semibold text-right">
              Total: ${totalPrice.toFixed(2)}
            </div>

            <div className="mt-8 text-right">
              <button
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition"
                onClick={() => router.push("/cart/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}

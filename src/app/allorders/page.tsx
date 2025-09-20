"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import ProtectedRoute from "@/_components/ProtectedRoute";
import toast from "react-hot-toast";

type Order = {
  _id: string;
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
};

type TokenPayload = {
  id: string;
};

function AllOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const token = Cookies.get("token");
    if (!token) {
      toast.error("You must be logged in to view orders");
      setLoading(false);
      return;
    }

    try {
      const decoded: TokenPayload = jwtDecode(token);
      const userId = decoded.id;

      if (!userId) {
        toast.error("Failed to extract user ID from token");
        setLoading(false);
        return;
      }

      const res = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
        {
          headers: { token },
        }
      );

      const raw = res.data?.data;
      setOrders(Array.isArray(raw) ? raw : []);
    } catch (error: any) {
      console.error("❌ Fetch orders failed:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });

      toast.error("Server error while loading orders");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6">📦 Your Orders</h1>

        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p>You haven’t placed any orders yet.</p>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="border border-gray-300 dark:border-gray-700 rounded-lg p-4"
              >
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Order ID: <span className="font-mono">{order._id}</span>
                </p>
                <p className="text-sm">Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
                <p className="text-sm">Total: ${order.totalOrderPrice.toFixed(2)}</p>
                <p className="text-sm">
                  Status:{" "}
                  <span className="font-semibold">
                    {order.isDelivered ? "Delivered" : order.isPaid ? "Paid" : "Pending"}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}

export default AllOrdersPage;

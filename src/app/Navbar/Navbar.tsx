"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import Cookies from "js-cookie";
import axios from "axios";

export default function Navbar() {
  const path = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const checkAuthAndCart = async () => {
      const token = Cookies.get("token");
      setIsLoggedIn(!!token);

      if (token) {
        try {
          const res = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
            headers: { token },
          });
          const items = res.data.data?.products || [];
          const totalItems = items.reduce((sum: number, item: { count: number }) => sum + item.count, 0);
          setCartCount(totalItems);
        } catch (err: unknown) {
          if (axios.isAxiosError(err)) {
            console.error("❌ Cart fetch failed:", err.response?.data || err.message);
          } else {
            console.error("❌ Unexpected error:", err);
          }
          setCartCount(0);
        }
      } else {
        setCartCount(0);
      }
    }      

    checkAuthAndCart();
    const interval = setInterval(checkAuthAndCart, 1000);
    return () => clearInterval(interval);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Cart", href: "/cart" },
    { name: "Wish List", href: "/wishlist" },
    { name: "Products", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "Brands", href: "/brands" },
  ];

  return (
    <nav className="bg-white shadow-md dark:bg-gray-900 transition-all duration-300">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <ShoppingCart className="text-green-600 w-7 h-7 group-hover:scale-110 transition-transform" />
          <span className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-green-600 transition-colors">
            Shop Mart
          </span>
        </Link>

        {/* Center Links */}
        <ul className="hidden md:flex items-center space-x-6 font-medium">
          {links.map((link, idx) => (
            <li key={idx}>
              <Link
                href={link.href}
                className={`px-2 py-1 rounded ${
                  path === link.href
                    ? "text-green-700 font-semibold bg-green-100 dark:bg-green-800 dark:text-white"
                    : "text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400"
                } transition-all duration-200`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Cart with badge */}
          <Link href="/cart" className="relative group">
            <ShoppingCart className="w-6 h-6 text-gray-700 dark:text-white group-hover:text-green-600 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full px-1.5 py-0.5 shadow-md">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth button */}
          {isLoggedIn && (
            <Link
              href="/logout"
              className="px-3 py-1 rounded text-white bg-red-500 hover:bg-red-600 transition-colors font-medium"
            >
              Log out
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

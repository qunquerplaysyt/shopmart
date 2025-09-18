"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar/Navbar";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const hideNavbar = path === "/login";

  return (
    <html lang="en">
      <body className="bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <Toaster position="top-right" />
        {!hideNavbar && <Navbar />}
        <main className="min-h-screen px-4 py-6">{children}</main>
      </body>
    </html>
  );
}

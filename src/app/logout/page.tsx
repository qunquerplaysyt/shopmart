
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    Cookies.remove("token");
    router.push("/login");
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-green-100 to-green-300 dark:from-gray-800 dark:to-gray-900 transition-all">
      <h1 className="text-2xl font-semibold text-gray-800 dark:text-white animate-pulse">
        Logging out...
      </h1>
    </div>
  );
}


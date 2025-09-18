"use client";

import { useState } from "react";

export default function PaymentSelector() {
  const [selected, setSelected] = useState("");

  const renderLayout = () => {
    switch (selected) {
      case "stripe":
        return <StripeLayout />;
      case "paypal":
        return <PayPalLayout />;
      case "fawry":
        return <FawryLayout />;
      case "paymob":
        return <PaymobLayout />;
      default:
        return (
          <p className="text-gray-400 text-center">
            Please select a payment method above.
          </p>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white px-4 py-10">
      <h1 className="text-2xl font-bold mb-6 text-yellow-400 text-center">
        💳 Choose Payment Method
      </h1>

      <div className="grid grid-cols-2 gap-6 max-w-md mx-auto mb-10">
        <button
          onClick={() => setSelected("stripe")}
          className={`py-3 rounded font-semibold ${
            selected === "stripe"
              ? "bg-purple-700"
              : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          Stripe
        </button>
        <button
          onClick={() => setSelected("paypal")}
          className={`py-3 rounded font-semibold ${
            selected === "paypal"
              ? "bg-blue-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          PayPal
        </button>
        <button
          onClick={() => setSelected("fawry")}
          className={`py-3 rounded font-semibold ${
            selected === "fawry"
              ? "bg-green-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          Fawry
        </button>
        <button
          onClick={() => setSelected("paymob")}
          className={`py-3 rounded font-semibold ${
            selected === "paymob"
              ? "bg-red-700"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          Paymob
        </button>
      </div>

      <div className="max-w-xl mx-auto bg-gray-950 border border-gray-700 p-6 rounded-lg shadow">
        {renderLayout()}
      </div>
    </div>
  );
}

// 💳 Layouts for each payment method

function StripeLayout() {
  return (
    <div className="text-purple-400">
      <h2 className="text-xl font-bold mb-2">Stripe Checkout</h2>
      <p>
        You’ll be redirected to a secure Stripe page to complete your payment.
      </p>
    </div>
  );
}

function PayPalLayout() {
  return (
    <div className="text-blue-400">
      <h2 className="text-xl font-bold mb-2">PayPal</h2>
      <p>
        PayPal Smart Buttons will appear here. You can pay with your PayPal
        account or card.
      </p>
    </div>
  );
}

function FawryLayout() {
  return (
    <div className="text-green-400">
      <h2 className="text-xl font-bold mb-2">Fawry</h2>
      <p>
        You’ll receive a reference code to pay at any Fawry outlet or kiosk.
      </p>
    </div>
  );
}

function PaymobLayout() {
  return (
    <div className="text-red-400">
      <h2 className="text-xl font-bold mb-2">Paymob</h2>
      <p>
        You’ll be redirected to Paymob’s secure payment gateway to complete
        your transaction.
      </p>
    </div>
  );
}

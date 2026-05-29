"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const AddressCard = () => {
  const [show, setShow] = useState("");

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <h1 className="capitalize text-green-800 mb-3 text-lg font-semibold">
        select the order
      </h1>

      {/* Radio Buttons */}
      <div className="flex gap-6 flex-wrap">
        <label className="flex items-center gap-2 uppercase cursor-pointer">
          <input
            type="radio"
            name="orderType"
            checked={show === "pickup"}
            onChange={() => setShow("pickup")}
          />
          <span>pickup</span>
        </label>

        <label className="flex items-center gap-2 uppercase cursor-pointer">
          <input
            type="radio"
            name="orderType"
            checked={show === "delivery"}
            onChange={() => setShow("delivery")}
          />
          <span>home delivery</span>
        </label>
      </div>

      {/* Animated Content */}
      <AnimatePresence mode="wait">
        {show === "pickup" && (
          <motion.div
            key="pickup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-5 p-5 rounded-xl shadow-md bg-gray-50"
          >
            <p className="text-sm leading-6">
              2nd floor, No 150A, S1, Gangai Amman Kovil Street, PTC Nagar,
              Thoraipakkam, Chennai, Tamil Nadu 600097
            </p>
          </motion.div>
        )}

        {show === "delivery" && (
          <motion.div
            key="delivery"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-5 p-5 bg-green-50 rounded-2xl shadow-md"
          >
            <h1 className="text-lg font-semibold mb-3">Home Delivery</h1>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <input
                className="col-span-1 sm:col-span-2 outline-none p-2 border rounded-md"
                type="text"
                placeholder="Name"
              />
              <input
                className="col-span-1 sm:col-span-2 outline-none p-2 border rounded-md"
                type="text"
                placeholder="Mobile Number"
              />
              <textarea
                className="col-span-1 sm:col-span-2 outline-none p-2 border rounded-md"
                placeholder="Home Delivery Address"
              ></textarea>
              <input
                className="outline-none p-2 border rounded-md"
                type="text"
                placeholder="City"
              />
              <input
                className="outline-none p-2 border rounded-md"
                type="text"
                placeholder="State"
              />
              <input
                className="col-span-1 sm:col-span-2 outline-none p-2 border rounded-md"
                type="text"
                placeholder="Pincode"
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
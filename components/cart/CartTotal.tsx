"use client"
import React from 'react'
import { IndianRupee, Tag } from 'lucide-react'

const CartTotal = () => {

    const subtotal = 200
    const delivery = 20
    const discount = 30
    const total = subtotal + delivery - discount

    return (
        <div className="w-full max-w-md ml-auto">

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-5">

                <h2 className="text-xl font-semibold text-gray-800">
                    Order Summary
                </h2>

                <div className="space-y-3 text-sm">

                    <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span className="flex items-center gap-1">
                            <IndianRupee size={14}/> {subtotal}
                        </span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                        <span>Delivery Fee</span>
                        <span className="flex items-center gap-1">
                            <IndianRupee size={14}/> {delivery}
                        </span>
                    </div>

                    <div className="flex justify-between text-green-600">
                        <span className="flex items-center gap-1">
                            <Tag size={14}/> Discount
                        </span>
                        <span className="flex items-center gap-1">
                            - <IndianRupee size={14}/> {discount}
                        </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="flex items-center gap-1">
                             Sub Total
                        </span>
                        <span className="flex items-center gap-1">
                             {discount}
                        </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="flex items-center gap-1">
                            Web Portal Charges
                        </span>
                        <span className="flex items-center gap-1">
                            {discount}
                        </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="flex items-center gap-1">
                            Transaction fee
                        </span>
                        <span className="flex items-center gap-1">
                            {discount}
                        </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="flex items-center gap-1">
                            SGST 9% on Portal Charges
                        </span>
                        <span className="flex items-center gap-1">
                           {discount}
                        </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="flex items-center gap-1">
                            CGST 9% on Portal Charges
                        </span>
                        <span className="flex items-center gap-1">
                           {discount}
                        </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="flex items-center gap-1">
                            A 5% GST on product quantity of less than 25kgs
                        </span>
                        <span className="flex items-center gap-1">
                           {discount}
                        </span>
                    </div>
                </div>

                <div className="border-t border-dashed"></div>

                <div className="flex justify-between items-center text-lg font-semibold text-gray-900">
                    <span>Total</span>
                    <span className="flex items-center gap-1">
                        <IndianRupee size={18}/> {total}
                    </span>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg">
                    Proceed to Checkout
                </button>

            </div>

            <div className="mt-5 bg-green-50 border border-green-100 rounded-xl p-4 text-sm text-green-800">
                🎉 You saved ₹{discount} on this order
            </div>

        </div>
    )
}

export default CartTotal
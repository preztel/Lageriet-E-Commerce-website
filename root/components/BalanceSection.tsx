"use client";

import { Info } from "lucide-react";

export default function BalanceSection() {
    return (
        <div className="px-8 mb-8">
            {/* Balance Card */}
            <div className="bg-gray-100/50 rounded-lg p-4 flex justify-between items-center mb-8">
                <div className="flex items-baseline gap-2">
                    <span className="text-sm text-gray-500 font-medium">Loyalty Points:</span>
                    <span className="text-2xl font-bold text-gray-900">2,450 pts</span>
                    <Info size={16} className="text-pink-400 ml-1" />
                </div>
                <button className="text-xs font-bold text-pink-600 hover:text-pink-700 tracking-wide uppercase">
                    Redeem
                </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-8 border-b border-gray-100 pb-1">
                <button className="text-sm font-medium text-gray-900 pb-3 border-b-2 border-gray-900 px-1">
                    All
                </button>
                <button className="text-sm font-medium text-gray-500 hover:text-gray-900 pb-3 border-b-2 border-transparent hover:border-gray-200 transition-colors px-1">
                    Men's
                </button>
                <button className="text-sm font-medium text-gray-500 hover:text-gray-900 pb-3 border-b-2 border-transparent hover:border-gray-200 transition-colors px-1">
                    Women's
                </button>
            </div>
        </div>
    );
}

"use client";

import { ShoppingBag, Heart, Gift } from "lucide-react";
import { ReactNode } from "react";

interface ProductRowProps {
    name: string;
    price: string;
    brand: string;
    icon: ReactNode;
    color: string;
}

export default function ProductRow({ name, price, brand, icon, color }: ProductRowProps) {
    return (
        <div className="bg-white border border-gray-100 rounded-lg p-5 flex items-center mb-3 shadow-sm hover:shadow-md transition-shadow">
            {/* Icon */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white mr-4 shadow-sm`} style={{ backgroundColor: color }}>
                {icon}
            </div>

            {/* Info */}
            <div className="flex-1">
                <p className="text-xs text-gray-400 font-medium mb-0.5">{brand}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-lg font-bold text-gray-900">{name}</h3>
                    <span className="text-sm font-semibold text-gray-500">{price}</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-12 mr-8">
                <button className="flex flex-col items-center gap-1 group">
                    <div className="bg-pink-50 text-pink-500 p-2 rounded-full w-8 h-8 flex items-center justify-center transition-colors group-hover:bg-pink-100">
                        <ShoppingBag size={14} />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 group-hover:text-pink-600 transition-colors">Buy</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                    <div className="bg-transparent text-pink-500 p-2 rounded-full w-8 h-8 flex items-center justify-center transition-colors hover:bg-pink-50">
                        <Heart size={14} />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 group-hover:text-pink-600 transition-colors">Wishlist</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                    <div className="bg-transparent text-pink-500 p-2 rounded-full w-8 h-8 flex items-center justify-center transition-colors hover:bg-pink-50">
                        <Gift size={14} />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 group-hover:text-pink-600 transition-colors">Gift</span>
                </button>
            </div>
        </div>
    );
}

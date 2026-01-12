"use client";

import { ShoppingCart, Heart, Star, Share2 } from "lucide-react";

export default function FeaturedProduct() {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-6 mb-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    {/* Perfume Image Placeholder */}
                    <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-amber-200 mr-5 shadow-sm border-2 border-white ring-1 ring-gray-100">
                        <span className="font-serif font-bold text-xs">C5</span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium mb-1">Featured Scent</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-2xl font-bold text-gray-900">Chanel No. 5</h3>
                            <span className="text-lg font-bold text-gray-500">$135.00</span>
                        </div>
                    </div>
                </div>

                {/* Actions - Spread out evenly */}
                <div className="flex gap-12">
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-pink-50 text-pink-500 p-2.5 rounded-full ring-4 ring-transparent transition-all group-hover:ring-pink-50/50 group-hover:bg-pink-100">
                            <ShoppingCart size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-pink-600">Add to Cart</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-transparent text-pink-500 p-2.5 rounded-full hover:bg-pink-50 transition-colors">
                            <Heart size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-pink-600">Wishlist</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-transparent text-pink-500 p-2.5 rounded-full hover:bg-pink-50 transition-colors">
                            <Star size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-pink-600">Review</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-transparent text-pink-500 p-2.5 rounded-full hover:bg-pink-50 transition-colors">
                            <Share2 size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-pink-600">Share</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

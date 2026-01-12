"use client";

import { ArrowDown, Repeat, Landmark, ArrowUpFromLine } from "lucide-react";

export default function FeaturedAccount() {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-6 mb-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    {/* flag icon placeholder */}
                    <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center text-yellow-400 mr-5 shadow-sm border-2 border-white ring-1 ring-gray-100">
                        <span className="font-bold text-xs">EU</span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium mb-1">Euro account</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-2xl font-bold text-gray-900">20,629.18</h3>
                            <span className="text-lg font-bold text-gray-900">EUR</span>
                        </div>
                    </div>
                </div>

                {/* Actions - Spread out evenly */}
                <div className="flex gap-12">
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-blue-50 text-blue-500 p-2.5 rounded-full ring-4 ring-transparent transition-all group-hover:ring-blue-50/50 group-hover:bg-blue-100">
                            <Repeat size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-blue-600">Exchange</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-transparent text-blue-500 p-2.5 rounded-full hover:bg-blue-50 transition-colors">
                            <ArrowDown size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-blue-600">Receive</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-transparent text-blue-500 p-2.5 rounded-full hover:bg-blue-50 transition-colors">
                            <Landmark size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-blue-600">Bank deposit</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="bg-transparent text-blue-500 p-2.5 rounded-full hover:bg-blue-50 transition-colors">
                            <ArrowUpFromLine size={18} />
                        </div>
                        <span className="text-[11px] font-medium text-gray-500 group-hover:text-blue-600">Bank withdrawal</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

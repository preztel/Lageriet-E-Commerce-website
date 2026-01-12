"use client";

import { ArrowUp, ArrowDown, Repeat } from "lucide-react";
import { ReactNode } from "react";

interface AccountRowProps {
    name: string;
    balance: string;
    symbol: string;
    icon: ReactNode;
    color: string;
}

export default function AccountRow({ name, balance, symbol, icon, color }: AccountRowProps) {
    return (
        <div className="bg-white border border-gray-100 rounded-lg p-5 flex items-center mb-3 shadow-sm hover:shadow-md transition-shadow">
            {/* Icon */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white mr-4 shadow-sm`} style={{ backgroundColor: color }}>
                {icon}
            </div>

            {/* Info */}
            <div className="flex-1">
                <p className="text-xs text-gray-400 font-medium mb-0.5">{name}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-lg font-bold text-gray-900">{balance}</h3>
                    <span className="text-sm font-semibold text-gray-900">{symbol}</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-12 mr-8">
                <button className="flex flex-col items-center gap-1 group">
                    <div className="bg-blue-50 text-blue-500 p-2 rounded-full w-8 h-8 flex items-center justify-center transition-colors group-hover:bg-blue-100">
                        <Repeat size={14} />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 group-hover:text-blue-600 transition-colors">Exchange</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                    <div className="bg-transparent text-blue-500 p-2 rounded-full w-8 h-8 flex items-center justify-center transition-colors hover:bg-blue-50">
                        <ArrowUp size={14} />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 group-hover:text-blue-600 transition-colors">Send</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                    <div className="bg-transparent text-blue-500 p-2 rounded-full w-8 h-8 flex items-center justify-center transition-colors hover:bg-blue-50">
                        <ArrowDown size={14} />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 group-hover:text-blue-600 transition-colors">Receive</span>
                </button>
            </div>
        </div>
    );
}

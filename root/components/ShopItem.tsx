"use client";

import { ShoppingBag } from "lucide-react";
import Image from "next/image";

interface ShopItemProps {
    name: string;
    category: string;
    description: string;
    priceBTC: string;
    priceETH: string;
}

export default function ShopItem({ name, category, description, priceBTC, priceETH }: ShopItemProps) {
    // Mock prices for visual cloning
    const originalPrice = 299;
    const currentPrice = 199;

    // Use passed props or fallbacks
    const btc = priceBTC || "0.000109";

    return (
        <div className="group relative h-full">
            {/* Card Container */}
            <div className="relative bg-white rounded-[32px] p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-100/50 border border-zinc-100 h-full flex flex-col">

                {/* Badge */}
                <div className="absolute top-6 left-6 z-10 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Salg
                </div>

                {/* Image Area */}
                <div className="relative w-full aspect-square mb-4 rounded-2xl bg-zinc-50 flex items-center justify-center overflow-hidden group-hover:bg-zinc-100 transition-colors">
                    {/* Placeholder visual */}
                    <div className="text-4xl group-hover:scale-110 transition-transform duration-500">
                        📦
                    </div>
                </div>

                {/* Content */}
                <div className="mt-2 flex-1 flex flex-col">
                    <div className="text-center mb-4">
                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">
                            {category}
                        </p>
                        <h3 className="text-sm font-black text-zinc-900 uppercase tracking-tight mb-2 leading-tight">
                            {name}
                        </h3>

                        <div className="flex items-center justify-center gap-2 text-sm">
                            <span className="text-zinc-400 line-through decoration-zinc-400/50">
                                {originalPrice} kr
                            </span>
                            <span className="text-zinc-900 font-bold">
                                {currentPrice} kr
                            </span>
                        </div>
                    </div>

                    {/* Crypto Pills - Bottom aligned */}
                    <div className="mt-auto space-y-2">
                        {/* BTC */}
                        <div className="flex items-center justify-between bg-[#FFF7ED] rounded-lg px-3 py-2 border border-[#FFEDD5]">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 relative shrink-0">
                                    <Image src="/icons/btc.png" alt="BTC" fill className="object-contain" />
                                </div>
                                <span className="text-[10px] font-bold text-[#9A3412] uppercase tracking-wide">BTC</span>
                            </div>
                            <span className="text-[10px] font-bold text-[#9A3412] font-mono">{btc}</span>
                        </div>

                        {/* ETH */}
                        <div className="flex items-center justify-between bg-zinc-50 rounded-lg px-3 py-2 border border-zinc-100">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 relative shrink-0">
                                    <Image src="/icons/eth.png" alt="ETH" fill className="object-contain" />
                                </div>
                                <span className="text-[10px] font-bold text-zinc-700 uppercase tracking-wide">ETH</span>
                            </div>
                            <span className="text-[10px] font-bold text-zinc-700 font-mono">{priceETH || "0.055"}</span>
                        </div>
                    </div>
                </div>

                {/* Hover Action - Add to Cart */}
                {/* Floating button over the image bottom area */}
                <div className="absolute inset-x-0 top-[40%] flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 pointer-events-none group-hover:pointer-events-auto">
                    <button className="bg-white text-zinc-900 font-bold text-xs uppercase py-3 px-6 rounded-full flex items-center gap-2 shadow-xl shadow-black/5 hover:scale-105 transition-transform border border-zinc-100">
                        <ShoppingBag size={14} />
                        Legg i handlekurv
                    </button>
                </div>
            </div>
        </div>
    );
}

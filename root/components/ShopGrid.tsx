"use client";

import { useState, useMemo } from "react";
import { Search, Filter, X, ChevronDown, Check } from "lucide-react";
import ShopItem from "./ShopItem";

// Product Data with Categories and Brands
const PRODUCTS = [
    {
        name: "Pink Kush la mousse",
        category: "Konsentrat",
        brand: "Lageriet",
        description: "46% THC, mye kvalitet for pengene.",
        priceBTC: "0.004 BTC",
        priceETH: "0.065 ETH",
    },
    {
        name: "Solar Flare",
        category: "Parfyme",
        brand: "Tom Ford",
        description: "Bursting with citrus energy, this fragrance combines blood orange and spicy ginger.",
        priceBTC: "0.005 BTC",
        priceETH: "0.082 ETH",
    },
    {
        name: "Quantum Rose",
        category: "Parfyme",
        brand: "Chanel",
        description: "Molecularly distilled rose petals mixed with metallic saffron and white musk.",
        priceBTC: "0.003 BTC",
        priceETH: "0.048 ETH",
    },
    {
        name: "Crypto Aqua",
        category: "Parfyme",
        brand: "Dior",
        description: "Clean, aquatic, and transparent. Notes of sea salt, driftwood, and virtual breeze.",
        priceBTC: "0.002 BTC",
        priceETH: "0.035 ETH",
    },
    {
        name: "Ledger Leather",
        category: "Parfyme",
        brand: "Tom Ford",
        description: "Rugged and sophisticated. Tuscan leather, tobacco leaf, and a hint of warm vanilla.",
        priceBTC: "0.006 BTC",
        priceETH: "0.091 ETH",
    },
    {
        name: "Ether Jasmine",
        category: "Parfyme",
        brand: "Chanel",
        description: "Light and airy jasmine sambac floating on a cloud of aldehydes and pear.",
        priceBTC: "0.004 BTC",
        priceETH: "0.055 ETH",
    },
];

const CATEGORIES = ["Alle", "Parfyme", "Konsentrat"];

export default function ShopGrid() {
    const [selectedCategory, setSelectedCategory] = useState("Alle");
    const [selectedBrand, setSelectedBrand] = useState("Alle");
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    // Filter Logic
    const filteredProducts = useMemo(() => {
        return PRODUCTS.filter((product) => {
            const matchesCategory = selectedCategory === "Alle" || product.category === selectedCategory;
            const matchesBrand = selectedBrand === "Alle" || product.brand === selectedBrand;
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesBrand && matchesSearch;
        });
    }, [selectedCategory, selectedBrand, searchQuery]);

    // Dynamic Brands based on selected category (always include "Alle")
    const availableBrands = useMemo(() => {
        if (selectedCategory === "Alle") {
            // Get all brands from all products
            const allBrands = Array.from(new Set(PRODUCTS.map(p => p.brand)));
            return ["Alle", ...allBrands];
        }
        // Get brands only from the selected category
        const categoryBrands = Array.from(new Set(PRODUCTS.filter(p => p.category === selectedCategory).map(p => p.brand)));
        return ["Alle", ...categoryBrands];
    }, [selectedCategory]);

    // Active Filters Count
    const activeFiltersCount = (selectedCategory !== "Alle" ? 1 : 0) + (selectedBrand !== "Alle" ? 1 : 0);

    return (
        <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
                {/* Search */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-zinc-400 group-focus-within:text-zinc-800 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Søk..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full pl-10 pr-3 py-3 border border-zinc-100 rounded-xl leading-5 bg-zinc-50 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-300 transition-all shadow-sm"
                    />
                </div>

                {/* Categories */}
                <div>
                    <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">Kategorier</h3>
                    <div className="space-y-2">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category}
                                onClick={() => {
                                    setSelectedCategory(category);
                                    setSelectedBrand("Alle"); // Reset brand when category changes
                                }}
                                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-between group ${selectedCategory === category
                                    ? "bg-zinc-900 text-white shadow-lg shadow-zinc-900/10"
                                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                                    }`}
                            >
                                <span>{category}</span>
                                {selectedCategory === category && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Brands (Dynamic) */}
                <div>
                    <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">Merker</h3>
                    <div className="space-y-2">
                        {availableBrands.map((brand) => (
                            <button
                                key={brand}
                                onClick={() => setSelectedBrand(brand)}
                                className="w-full text-left flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-zinc-50 group transition-colors"
                            >
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedBrand === brand
                                    ? "bg-zinc-900 border-zinc-900"
                                    : "border-zinc-300 group-hover:border-zinc-400 bg-white"
                                    }`}>
                                    {selectedBrand === brand && <Check size={10} className="text-white" />}
                                </div>
                                <span className={`text-sm ${selectedBrand === brand ? "text-zinc-900 font-bold" : "text-zinc-500 font-medium"}`}>
                                    {brand}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Status Card */}

            </aside>

            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6">
                <div className="flex gap-2">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Søk..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
                        />
                    </div>
                    <button
                        onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                        className={`flex items-center justify-center px-4 rounded-xl shadow-lg active:scale-95 transition-transform border ${isMobileFiltersOpen || activeFiltersCount > 0
                            ? "bg-zinc-900 text-white border-zinc-900 shadow-zinc-900/20"
                            : "bg-white text-zinc-900 border-zinc-200"
                            }`}
                    >
                        <Filter size={18} />
                        {activeFiltersCount > 0 && (
                            <span className="ml-2 bg-white text-zinc-900 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                {activeFiltersCount}
                            </span>
                        )}
                    </button>
                </div>

                {/* Mobile Filter Drawer */}
                {isMobileFiltersOpen && (
                    <div className="mt-4 p-5 bg-zinc-50 rounded-2xl border border-zinc-100 animate-in slide-in-from-top-2 fade-in duration-200 space-y-6">
                        {/* Mobile Categories */}
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs font-bold text-zinc-400 uppercase">Kategorier</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {CATEGORIES.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => {
                                            setSelectedCategory(category);
                                            setSelectedBrand("Alle");
                                        }}
                                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${selectedCategory === category
                                            ? "bg-zinc-900 text-white border-zinc-900 shadow-md"
                                            : "bg-white text-zinc-600 border-zinc-200"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Mobile Brands (Dynamic) */}
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs font-bold text-zinc-400 uppercase">Merker</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {availableBrands.map((brand) => (
                                    <button
                                        key={brand}
                                        onClick={() => setSelectedBrand(brand)}
                                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${selectedBrand === brand
                                            ? "bg-zinc-900 text-white border-zinc-900 shadow-md"
                                            : "bg-white text-zinc-600 border-zinc-200"
                                            }`}
                                    >
                                        {brand}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => { setSelectedCategory("Alle"); setSelectedBrand("Alle"); setSearchQuery(""); }}
                            className="w-full py-3 text-xs font-bold text-zinc-500 bg-white border border-zinc-200 rounded-xl hover:bg-zinc-100 transition-colors"
                        >
                            Nullstill alle filter
                        </button>
                    </div>
                )}
            </div>

            {/* Product Grid */}
            <div className="flex-1">
                <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm text-zinc-500">
                        Viser <span className="font-bold text-zinc-900">{filteredProducts.length}</span> produkter
                    </p>

                    {/* Active Filters Summary (Chips) */}
                    {(selectedCategory !== "Alle" || selectedBrand !== "Alle") && (
                        <div className="flex gap-2">
                            {selectedCategory !== "Alle" && (
                                <button onClick={() => { setSelectedCategory("Alle"); setSelectedBrand("Alle"); }} className="flex items-center gap-1.5 px-3 py-1 bg-zinc-100 text-zinc-600 rounded-full text-xs font-bold hover:bg-zinc-200">
                                    {selectedCategory} <X size={12} />
                                </button>
                            )}
                            {selectedBrand !== "Alle" && (
                                <button onClick={() => setSelectedBrand("Alle")} className="flex items-center gap-1.5 px-3 py-1 bg-zinc-100 text-zinc-600 rounded-full text-xs font-bold hover:bg-zinc-200">
                                    {selectedBrand} <X size={12} />
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 pb-16">
                        {filteredProducts.map((product) => (
                            <ShopItem
                                key={product.name}
                                name={product.name}
                                category={product.category}
                                description={product.description}
                                priceBTC={product.priceBTC}
                                priceETH={product.priceETH}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-zinc-50 rounded-3xl border-2 border-dashed border-zinc-100">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-100 mb-4">
                            <Search className="w-5 h-5 text-zinc-400" />
                        </div>
                        <h3 className="text-zinc-900 font-bold">Ingen produkter funnet</h3>
                        <p className="text-zinc-500 text-sm mt-1">Søket ditt ga ingen treff.</p>
                        <button
                            onClick={() => { setSearchQuery(""); setSelectedCategory("Alle"); setSelectedBrand("Alle"); }}
                            className="mt-6 text-sm font-bold text-zinc-900 hover:text-zinc-600 underline"
                        >
                            Nullstill filter
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

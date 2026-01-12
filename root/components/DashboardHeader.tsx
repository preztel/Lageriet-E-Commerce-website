"use client";

import { Plus } from "lucide-react";

export default function DashboardHeader() {
    return (
        <div className="flex justify-between items-center mb-8 px-8">
            <h1 className="text-3xl font-bold text-gray-900">My Collection</h1>
            <button className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm">
                <Plus size={18} />
                Browse Catalog
            </button>
        </div>
    );
}

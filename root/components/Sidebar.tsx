"use client";

import {
  CreditCard,
  Settings,
  Users,
  FileText,
  CheckCircle,
  ArrowLeftRight,
  Wallet,
  Building2,
  ChevronDown
} from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  const menuItems = [
    { name: "Shop", icon: ArrowLeftRight, href: "#" }, // Keeping icons for now, can swap later if needed 
    { name: "Wishlist", icon: CheckCircle, href: "#" },
    { name: "My Orders", icon: FileText, href: "#" },
    { name: "Collection", icon: Wallet, href: "#", active: true },
    { name: "Gift Cards", icon: Users, href: "#" },
    { name: "Reviews", icon: CreditCard, href: "#" },
    { name: "Settings", icon: Settings, href: "#" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-full">
      {/* Company Header */}
      <div className="p-6 border-b border-gray-50 mb-2">
        <button className="flex items-center gap-3 w-full text-left">
          <div className="w-8 h-8 rounded-full bg-pink-900 flex items-center justify-center text-white font-bold">
            <Building2 size={16} />
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-gray-900">MyPerfum</h2>
            <p className="text-xs text-gray-400">Elie Lv</p>
          </div>
          <ChevronDown size={14} className="text-gray-400" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${item.active
                ? "bg-pink-50 text-pink-600"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
          >
            <item.icon size={18} />
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Promo Widget */}
      <div className="p-4 mt-auto">
        <div className="relative overflow-hidden rounded-2xl bg-pink-600 p-5 text-white shadow-lg">
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-1">Summer Scent</h3>
            <p className="text-xs text-pink-100 mb-4">New collection is here</p>
            <button className="bg-white text-pink-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-pink-50 transition-colors">
              Explore
            </button>
          </div>

          {/* Abstract Background Shapes */}
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-pink-500 rounded-full blur-2xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-20 h-20 bg-pink-400 rounded-full blur-xl opacity-50"></div>
          {/* 3D-like elements simulation */}
          <div className="absolute bottom-[-10px] right-[-10px] w-20 h-20 bg-gradient-to-br from-purple-200 to-pink-300 rounded-full opacity-80 blur-sm transform rotate-45"></div>
        </div>
      </div>
    </aside>
  );
}

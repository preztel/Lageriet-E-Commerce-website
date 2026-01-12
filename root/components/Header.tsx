import { ShoppingBag, Globe } from "lucide-react";
import Link from "next/link";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="relative h-10 flex items-center">
                            <h1 className="text-3xl font-black text-zinc-900 uppercase tracking-tighter">Lageriet</h1>
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link href="/shop" className="text-sm font-medium text-zinc-900 hover:text-zinc-600 uppercase tracking-wide">
                            Produkter
                        </Link>
                        <Link href="/" className="text-sm font-medium text-zinc-900 hover:text-zinc-600 uppercase tracking-wide">
                            Kontakt
                        </Link>
                    </nav>

                    {/* Utilities */}
                    <div className="flex items-center space-x-6">
                        <button className="text-zinc-900 hover:text-zinc-600 flex items-center gap-1">
                            <Globe size={20} strokeWidth={1.5} />
                            <span className="text-xs font-bold">NO</span>
                        </button>
                        <button className="text-zinc-900 hover:text-zinc-600 relative">
                            <ShoppingBag size={20} strokeWidth={1.5} />
                            <span className="absolute -top-1 -right-1 bg-zinc-900 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                0
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

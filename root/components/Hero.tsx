import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-white pt-16 pb-32 lg:pt-24 lg:pb-40">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column: Text */}
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-900 uppercase tracking-tighter leading-[0.9]">
                            Garantert levering i hele Norge!
                        </h1>
                        <p className="mt-6 text-lg text-zinc-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            Utforsk vårt utvalg av premium produkter. Vi tilbyr rask frakt, diskret innpakning og enestående kundeservice. Betal enkelt med krypto.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link
                                href="#products"
                                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors uppercase tracking-wide"
                            >
                                Se Produkter
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Visual */}
                    <div className="relative">
                        {/* Inner Glow for product focus */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-200/40 rounded-full blur-2xl -z-10" />

                        <div className="relative aspect-square w-full max-w-md mx-auto bg-zinc-50 rounded-3xl border border-zinc-100 flex items-center justify-center p-8 shadow-2xl shadow-blue-100/50 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="relative w-full h-full">
                                <Image
                                    src="/images/header.png"
                                    alt="Premium Produkt"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

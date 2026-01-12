"use client";

import { Smartphone, Bitcoin, Send, CheckCircle, ArrowRight } from "lucide-react";

const STEPS = [
    {
        title: "Åpne Revolut",
        description: "Gå til 'Crypto'-fanen i Revolut-appen din. Har du ikke Revolut? Det tar 2 minutter å sette opp.",
        icon: Smartphone,
        color: "bg-blue-50 text-blue-600",
    },
    {
        title: "Kjøp Valuta",
        description: "Søk opp 'Bitcoin' (BTC) eller 'Ethereum' (ETH) og kjøp for beløpet du skal handle for.",
        icon: Bitcoin,
        color: "bg-orange-50 text-orange-600",
    },
    {
        title: "Send Betaling",
        description: "Trykk 'Send', velg 'Crypto wallet', og skann QR-koden i kassen eller lim inn adressen.",
        icon: Send,
        color: "bg-purple-50 text-purple-600",
    },
    {
        title: "Ferdig!",
        description: "Betalingen registreres automatisk innen få minutter, og vi sender pakken din.",
        icon: CheckCircle,
        color: "bg-green-50 text-green-600",
    },
];

export default function CryptoTutorial() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-black text-zinc-900 uppercase tracking-tight mb-4">
                        Slik betaler du med Revolut
                    </h2>
                    <p className="text-zinc-500 text-lg">
                        En av de raskeste og tryggeste måtene å betale med krypto på.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {STEPS.map((step, index) => (
                        <div key={index} className="relative group">
                            {/* Connector Line (Desktop) */}
                            {index < STEPS.length - 1 && (
                                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-zinc-100 -z-10" />
                            )}

                            <div className="bg-white rounded-3xl p-8 border border-zinc-100 transition-all duration-300 hover:shadow-xl hover:shadow-zinc-900/5 hover:-translate-y-1 h-full flex flex-col items-center text-center">
                                {/* Icon */}
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-2xl mb-6 ${step.color}`}>
                                    <step.icon size={32} />
                                </div>

                                {/* Step Number Badge */}
                                <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-zinc-50 text-zinc-400 font-bold text-xs flex items-center justify-center border border-zinc-100">
                                    {index + 1}
                                </div>

                                <h3 className="text-lg font-bold text-zinc-900 mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-zinc-500 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA / Note */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-50 rounded-full border border-zinc-100 text-sm text-zinc-500">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        Vi støtter også betaling fra andre wallets som Coinbase, Binance, etc.
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";

import AccountRow from "./AccountRow";
import FeaturedAccount from "./FeaturedAccount";
import { Bitcoin, Boxes, X, Command } from "lucide-react";

export default function AccountList() {
    const accounts = [
        {
            name: "Bitcoin account",
            balance: "7.26895",
            symbol: "BTC",
            icon: <Bitcoin size={20} />,
            color: "#F7931A", // Bitcoin orange
        },
        {
            name: "Etherum account",
            balance: "160.29",
            symbol: "ETH",
            icon: <Boxes size={20} />, // Using Boxes as a geometric placeholder
            color: "#3C3C3D", // Ethereum dark gray
        },
        {
            name: "XRP account",
            balance: "9861.6864",
            symbol: "XRP",
            icon: <X size={20} />,
            color: "#346AA9", // XRP blue
        },
        {
            name: "Litecoin account",
            balance: "114.74",
            symbol: "LTC",
            icon: <span className="font-bold text-sm">Ł</span>,
            color: "#345D9D", // Litecoin blue
        },
        {
            name: "Stellar account",
            balance: "9333.37",
            symbol: "XLM",
            icon: <Command size={20} />, // Using Command as a distinct shape
            color: "#141414", // Stellar black
        },
    ];

    return (
        <div className="px-8 pb-10">
            <FeaturedAccount />

            <div className="mt-4">
                {accounts.map((acc) => (
                    <AccountRow
                        key={acc.symbol}
                        name={acc.name}
                        balance={acc.balance}
                        symbol={acc.symbol}
                        icon={acc.icon}
                        color={acc.color}
                    />
                ))}
            </div>
        </div>
    );
}

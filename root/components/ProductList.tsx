"use client";

import ProductRow from "./ProductRow";
import FeaturedProduct from "./FeaturedProduct";
import { Sparkles, Flower2, Droplets, Zap, Crown } from "lucide-react";

export default function ProductList() {
    const products = [
        {
            name: "Sauvage",
            brand: "Dior",
            price: "$110.00",
            icon: <Zap size={20} />,
            color: "#18181b", // Black
        },
        {
            name: "Black Opium",
            brand: "YSL",
            price: "$125.00",
            icon: <Sparkles size={20} />,
            color: "#be185d", // Pink-700
        },
        {
            name: "Acqua di Gio",
            brand: "Giorgio Armani",
            price: "$98.00",
            icon: <Droplets size={20} />,
            color: "#0ea5e9", // Sky blue
        },
        {
            name: "Flowerbomb",
            brand: "Viktor&Rolf",
            price: "$142.00",
            icon: <Flower2 size={20} />,
            color: "#ec4899", // Pink-500
        },
        {
            name: "Aventus",
            brand: "Creed",
            price: "$365.00",
            icon: <Crown size={20} />,
            color: "#ca8a04", // Gold/Yellow-600
        },
    ];

    return (
        <div className="px-8 pb-10">
            <FeaturedProduct />

            <div className="mt-4">
                {products.map((prod) => (
                    <ProductRow
                        key={prod.name}
                        name={prod.name}
                        price={prod.price}
                        brand={prod.brand}
                        icon={prod.icon}
                        color={prod.color}
                    />
                ))}
            </div>
        </div>
    );
}

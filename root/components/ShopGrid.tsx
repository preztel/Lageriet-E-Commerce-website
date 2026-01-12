"use client";

import ShopItem from "./ShopItem";

export default function ShopGrid() {
    const products = [
        {
            name: "Pink Kush la mousse",
            description: "46% THC, mye kvalitet for pengene.",
            priceBTC: "0.004 BTC",
            priceETH: "0.065 ETH",
        },
        {
            name: "Solar Flare",
            description: "Bursting with citrus energy, this fragrance combines blood orange and spicy ginger.",
            priceBTC: "0.005 BTC",
            priceETH: "0.082 ETH",
        },
        {
            name: "Quantum Rose",
            description: "Molecularly distilled rose petals mixed with metallic saffron and white musk.",
            priceBTC: "0.003 BTC",
            priceETH: "0.048 ETH",
        },
        {
            name: "Crypto Aqua",
            description: "Clean, aquatic, and transparent. Notes of sea salt, driftwood, and virtual breeze.",
            priceBTC: "0.002 BTC",
            priceETH: "0.035 ETH",
        },
        {
            name: "Ledger Leather",
            description: "Rugged and sophisticated. Tuscan leather, tobacco leaf, and a hint of warm vanilla.",
            priceBTC: "0.006 BTC",
            priceETH: "0.091 ETH",
        },
        {
            name: "Ether Jasmine",
            description: "Light and airy jasmine sambac floating on a cloud of aldehydes and pear.",
            priceBTC: "0.004 BTC",
            priceETH: "0.055 ETH",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-16">
            {products.map((product) => (
                <ShopItem
                    key={product.name}
                    name={product.name}
                    description={product.description}
                    priceBTC={product.priceBTC}
                    priceETH={product.priceETH}
                />
            ))}
        </div>
    );
}

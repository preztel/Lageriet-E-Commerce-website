import Header from "@/components/Header";
import ShopGrid from "@/components/ShopGrid";
import Footer from "@/components/Footer";

export default function Shop() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            <main>
                <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-black text-zinc-900 uppercase tracking-tighter">Våre Produkter</h2>
                            <p className="mt-2 text-zinc-500">Kvalitet du kan stole på</p>
                        </div>
                    </div>
                    <ShopGrid />
                </section>
            </main>

            <Footer />
        </div>
    );
}

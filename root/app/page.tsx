import Hero from "@/components/Hero";
import ShopGrid from "@/components/ShopGrid";
import Footer from "@/components/Footer";
import Header from "@/components/Header"; // Correct import if it exists
import CryptoTutorial from "@/components/CryptoTutorial";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50">
      <Header />
      <Hero />
      <CryptoTutorial />
      <div className="bg-white pb-20">
        <Footer />
      </div>
    </main>
  );
}

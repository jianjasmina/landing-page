import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Features from "@/components/Features";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky Header Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full overflow-hidden">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Tentang Coding Studio */}
        <About />

        {/* 3. Layanan Utama */}
        <Services />

        {/* 4. Keunggulan */}
        <Features />

        {/* 5. Portfolio Sederhana */}
        <Portfolio />

        {/* 6. Testimoni Klien */}
        <Testimonials />

        {/* 7. FAQ (Tanya Jawab) */}
        <FAQ />

        {/* 8. CTA WhatsApp */}
        <WhatsAppCTA />
      </main>

      {/* Footer Section */}
      <Footer />
    </>
  );
}

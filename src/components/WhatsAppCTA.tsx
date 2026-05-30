import { MessageSquare, PhoneCall, ShieldCheck } from "lucide-react";

export default function WhatsAppCTA() {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main CTA Card */}
        <div className="relative rounded-3xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-800 p-8 md:p-16 text-center shadow-2xl shadow-blue-900/20 overflow-hidden">
          
          {/* Decorative glowing blobs */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

          {/* Card Content */}
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            
            {/* Minimal Icon Badge */}
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 text-white shadow-lg">
              <PhoneCall className="w-5 h-5" />
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Siap Mewujudkan Sistem Digital <br className="hidden sm:inline" />
              Impian Bisnis & Instansi Anda?
            </h2>

            {/* Sub-headline */}
            <p className="text-blue-100 text-sm sm:text-base md:text-lg leading-relaxed mb-10 font-normal max-w-2xl">
              Jangan biarkan operasional manual menghambat pertumbuhan Anda. Konsultasikan kebutuhan website kustom, landing page premium, portal instansi, atau dashboard sistem operasional Anda bersama tim ahli Coding Studio sekarang.
            </p>

            {/* The Green WhatsApp CTA Button */}
            <div className="w-full sm:w-auto flex flex-col items-center gap-4">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20untuk%20konsultasi%20pembuatan%20website%2Fsistem%20internal."
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-2xl hover:shadow-emerald-500/35 hover:-translate-y-0.5 active:scale-98 transition-all duration-300 w-full sm:w-auto overflow-hidden"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span className="relative z-10">Konsultasi Gratis via WhatsApp</span>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-emerald-600 to-teal-500 transition-transform duration-500 ease-out" />
              </a>

              {/* Sub-text security assurance */}
              <div className="flex items-center gap-2 text-blue-200 text-xs mt-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>⚡ Konsultasi 100% Bebas Biaya | Respon Cepat & Ramah</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

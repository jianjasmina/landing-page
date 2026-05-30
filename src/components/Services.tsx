import { Globe, Layers, BarChart3, Cpu, Check } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Globe className="w-6 h-6 text-blue-600" />,
      title: "Website Kustom & Profil Instansi",
      target: "UMKM, Sekolah & Instansi",
      desc: "Membangun kredibilitas instansi atau bisnis Anda dengan website profesional, interaktif, responsif, dan mudah dikelola melalui dashboard admin.",
      features: ["Optimalisasi Google SEO", "Kecepatan Loading Maksimal", "Desain Responsif Mobile & Tablet"],
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: <Layers className="w-6 h-6 text-cyan-600" />,
      title: "Landing Page Konversi Tinggi",
      target: "Startup & Promosi Produk",
      desc: "Halaman penjualan dengan UI/UX premium, susunan pesan yang persuasif, serta penempatan tombol CTA strategis untuk melipatgandakan prospek pembeli.",
      features: ["Integrasi WhatsApp & Form Leads", "Animasi Interaktif Halus", "A/B Testing & analytics-ready"],
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-indigo-600" />,
      title: "Dashboard Admin & Analitik Data",
      target: "Manajemen & Operasional Bisnis",
      desc: "Visualisasikan omzet, grafik perkembangan, data pengguna, laporan inventaris, serta laporan statistik krusial secara real-time dan interaktif.",
      features: ["Grafik Visual Interaktif", "Export PDF/Excel dalam Sekali Klik", "Manajemen Hak Akses Pengguna"],
      color: "from-indigo-500 to-purple-600",
    },
    {
      icon: <Cpu className="w-6 h-6 text-emerald-600" />,
      title: "Sistem Internal & Aplikasi Web",
      target: "Sekolah, UMKM & Kantor",
      desc: "Solusi otomatisasi sistem kerja kustom seperti e-learning sekolah, sistem inventori barang gudang, ERP sederhana, dan aplikasi POS/Kasir.",
      features: ["Multi-Role Authentication Aman", "Automasi Alur Kerja Internal", "Database Terstruktur & Skalabel"],
      color: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section id="layanan" className="py-20 md:py-28 bg-slate-50/50 relative overflow-hidden scroll-mt-24">
      {/* Background glowing blob */}
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-3 block">
            Layanan Utama
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Solusi Produk Digital Kustom <br className="hidden sm:inline" />
            untuk Mengakselerasi Kinerja Anda
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Dari pembuatan web profil instansi hingga dashboard analitik yang kompleks. <br className="hidden md:inline" />
            Kami menjamin standard kualitas kode premium yang cepat, aman, dan mudah dioperasikan.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-3xl border border-slate-100 p-6 flex flex-col items-start hover:-translate-y-2 hover:border-blue-200 shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 text-left relative overflow-hidden"
            >
              {/* Subtle accent color top bar on hover */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${srv.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Service Icon Box */}
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-50 group-hover:border-blue-100 transition-all duration-300">
                {srv.icon}
              </div>

              {/* Service Target Badge */}
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                {srv.target}
              </span>

              {/* Service Title */}
              <h3 className="font-extrabold text-slate-900 text-lg mb-3 leading-snug group-hover:text-blue-600 transition-colors duration-200">
                {srv.title}
              </h3>

              {/* Service Description */}
              <p className="text-slate-600 text-xs leading-relaxed mb-6 font-normal">
                {srv.desc}
              </p>

              {/* Service Bullet Specs */}
              <div className="flex flex-col gap-2.5 w-full mb-8 mt-auto border-t border-slate-50 pt-5">
                {srv.features.map((feat, fidx) => (
                  <div key={fidx} className="flex items-start gap-2 text-left">
                    <div className="w-4 h-4 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-blue-600" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-700 leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Micro-CTA link */}
              <a
                href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20untuk%20konsultasi%20pembuatan%20website%2Fsistem%20internal."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 group-hover:text-blue-700 group-hover:translate-x-1 transition-all duration-300"
              >
                <span>Konsultasi Layanan Ini</span>
                <span className="text-xs">→</span>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

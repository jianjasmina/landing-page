import { BookOpen, ShoppingBag, BarChart3, Building2, Check } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "SmartSchool Portal & E-Learning",
      client: "Yayasan Pendidikan Harapan",
      category: "Sekolah & Instansi",
      desc: "Platform manajemen sekolah yang menyatukan absensi online, raport digital, e-learning interaktif untuk siswa, serta dashboard rekapitulasi data terpadu untuk kepala sekolah.",
      tech: ["Next.js", "Tailwind CSS", "TypeScript", "PostgreSQL"],
      icon: <BookOpen className="w-10 h-10 text-white" />,
      gradient: "from-blue-600 to-indigo-700",
      ctaText: "Konsultasi Sistem Sekolah",
    },
    {
      title: "FreshToko E-Commerce & WA Checkout",
      client: "FreshToko Swalayan Mandiri",
      category: "UMKM & E-Commerce",
      desc: "Toko online katalog produk segar ramah mobile. Memudahkan pelanggan memilih produk pangan harian lalu langsung melakukan checkout pesanan otomatis terarah ke WhatsApp admin toko.",
      tech: ["Next.js", "Tailwind CSS", "WhatsApp API", "Sanity CMS"],
      icon: <ShoppingBag className="w-10 h-10 text-white" />,
      gradient: "from-emerald-500 to-teal-600",
      ctaText: "Konsultasi Web E-Commerce",
    },
    {
      title: "Analytix SaaS Finance Dashboard",
      client: "Fintech Growth Startup",
      category: "Dashboard & Sistem Internal",
      desc: "Dashboard monitoring operasional perusahaan. Menyajikan visualisasi realtime grafik omzet penjualan, manajemen lisensi user, laporan transaksi bulanan, serta sinkronisasi API perbankan.",
      tech: ["Next.js", "Tailwind CSS", "Recharts", "Node.js"],
      icon: <BarChart3 className="w-10 h-10 text-white" />,
      gradient: "from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50",
      ctaText: "Konsultasi Dashboard Admin",
    },
    {
      title: "GovSmart Portal Layanan Publik",
      client: "Instansi Dinas Sosial Daerah",
      category: "Website Instansi",
      desc: "Website portal informasi layanan sosial masyarakat. Menyediakan publikasi berita instansi, pemetaan geospasial bantuan sosial, pengaduan keluhan online masyarakat, serta unduh dokumen.",
      tech: ["React.js", "Tailwind CSS", "Leaflet Maps", "Express"],
      icon: <Building2 className="w-10 h-10 text-white" />,
      gradient: "from-cyan-500 to-blue-600",
      ctaText: "Konsultasi Portal Instansi",
    },
  ];

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-slate-50/50 relative overflow-hidden scroll-mt-24">
      {/* Background decoration blur */}
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-3 block">
            Portfolio Pilihan
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Karya Terbaik Kami untuk <br className="hidden sm:inline" />
            Membantu Klien Tumbuh Hebat
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Dari digitalisasi operasional sekolah hingga optimalisasi omzet pelaku UMKM. <br className="hidden md:inline" />
            Kami merancang produk digital yang fungsional, estetik, dan berdampak nyata bagi bisnis Anda.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-3xl border border-slate-100/80 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1.5 transition-all duration-300 flex flex-col text-left"
            >
              {/* Card visual mockup top container */}
              <div className={`h-56 md:h-64 bg-gradient-to-tr ${proj.gradient} flex flex-col items-center justify-center relative p-6 overflow-hidden`}>
                
                {/* Visual grid dots decoration */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
                
                {/* Floating app icon */}
                <div className="relative z-10 w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  {proj.icon}
                </div>
                
                {/* Floating tags */}
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/10 tracking-wide uppercase">
                  {proj.category}
                </div>
              </div>

              {/* Card content text details */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">
                  Klien: {proj.client}
                </span>
                
                <h3 className="font-extrabold text-slate-900 text-xl mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                  {proj.title}
                </h3>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                  {proj.desc}
                </p>

                {/* Tech specifications pills */}
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {proj.tech.map((t, tid) => (
                    <span
                      key={tid}
                      className="text-[10px] sm:text-xs font-semibold text-slate-600 bg-slate-100/80 border border-slate-200/50 px-2.5 py-1 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20pembuatan%20sistem%20seperti%20${encodeURIComponent(proj.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 text-white text-xs sm:text-sm font-bold rounded-2xl hover:bg-blue-600 shadow-md hover:shadow-blue-600/20 active:scale-98 transition-all duration-300"
                >
                  <span>{proj.ctaText}</span>
                  <span className="text-xs">→</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

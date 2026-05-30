import { Code2, ShieldCheck, Zap, Smartphone, Search, LifeBuoy } from "lucide-react";

export default function Features() {
  const advantages = [
    {
      icon: <Code2 className="w-5 h-5 text-blue-600" />,
      title: "Clean Code & Skalabel",
      desc: "Kami menulis kode program yang bersih, modular, dan terdokumentasi dengan baik. Hal ini memudahkan proses pembaruan fitur di masa mendatang tanpa merusak sistem.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-cyan-600" />,
      title: "Transparansi Biaya & Fitur",
      desc: "Tidak ada biaya siluman atau tak terduga. Rincian fitur, estimasi biaya, dan jadwal pengerjaan tertulis lengkap di awal kontrak kerja untuk kenyamanan bersama.",
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      title: "Kecepatan Pemuatan Ekstrim",
      desc: "Menggunakan Next.js dan Tailwind CSS generasi terbaru untuk menjamin loading website Anda instan. Pengunjung betah, performa konversi pun meningkat.",
    },
    {
      icon: <Smartphone className="w-5 h-5 text-indigo-600" />,
      title: "Tampilan Mobile-Friendly",
      desc: "Lebih dari 70% pengguna mengakses web via smartphone. Kami merancang antarmuka yang sangat responsif, ergonomis, dan intuitif di semua layar ponsel.",
    },
    {
      icon: <Search className="w-5 h-5 text-emerald-600" />,
      title: "Struktur Ramah Google SEO",
      desc: "Website Anda dirancang menggunakan standar markup HTML5 semantik dan struktur SEO ramah mesin pencari, membantu website Anda tampil di halaman utama Google.",
    },
    {
      icon: <LifeBuoy className="w-5 h-5 text-rose-500" />,
      title: "Dukungan Teknis Premium",
      desc: "Kami mendampingi Anda pasca-serah-terima. Dapatkan garansi perbaikan bug secara gratis dan bantuan konsultasi berkala agar sistem Anda selalu aman.",
    },
  ];

  return (
    <section id="keunggulan" className="py-20 md:py-28 bg-white relative overflow-hidden scroll-mt-24">
      {/* Subtle backdrop circle */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-slate-50 rounded-full filter blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-3 block">
            Keunggulan Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Mengapa Coding Studio <br className="hidden sm:inline" />
            Adalah Partner Software Terpercaya?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Kami mengutamakan kualitas, ketepatan waktu, dan kepuasan jangka panjang klien. <br className="hidden md:inline" />
            Berikut adalah standar pengerjaan profesional yang kami terapkan di setiap baris kode kami.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 bg-slate-50/50 hover:bg-white rounded-3xl border border-slate-100 hover:border-blue-100/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col items-start text-left"
            >
              {/* Feature Icon container */}
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-6 shadow-sm">
                {adv.icon}
              </div>
              
              {/* Feature Title */}
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-3">
                {adv.title}
              </h3>
              
              {/* Feature Description */}
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                {adv.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

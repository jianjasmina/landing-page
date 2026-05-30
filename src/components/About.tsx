import { Target, Users, Sparkles, Code2 } from "lucide-react";

export default function About() {
  const stats = [
    { value: "50+", label: "Proyek Selesai" },
    { value: "99.9%", label: "Kepuasan Klien" },
    { value: "100%", label: "Custom Code (No Template)" },
  ];

  const values = [
    {
      icon: <Sparkles className="w-5 h-5 text-blue-600" />,
      title: "Desain Premium & Kustom",
      desc: "Setiap antarmuka (UI/UX) dirancang secara unik dari nol untuk mencerminkan identitas eksklusif bisnis atau instansi Anda.",
    },
    {
      icon: <Code2 className="w-5 h-5 text-cyan-600" />,
      title: "Kode Bersih & Cepat",
      desc: "Menggunakan Next.js dan Tailwind CSS terbaru untuk performa super cepat, optimal untuk SEO, dan ramah mobile.",
    },
    {
      icon: <Target className="w-5 h-5 text-indigo-600" />,
      title: "Solusi Tepat Sasaran",
      desc: "Membantu memecahkan masalah operasional nyata pada sekolah, UMKM, instansi, maupun startup kecil.",
    },
    {
      icon: <Users className="w-5 h-5 text-emerald-600" />,
      title: "Pendampingan Selamanya",
      desc: "Kami tidak meninggalkan Anda setelah selesai. Dapatkan konsultasi gratis & support berkelanjutan demi stabilitas sistem.",
    },
  ];

  return (
    <section id="tentang" className="py-20 md:py-28 bg-white overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side - Visual Grid of Value Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            {/* Soft backdrop glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />
            
            {values.map((val, idx) => (
              <div
                key={idx}
                className="group relative p-6 bg-slate-50/50 hover:bg-white rounded-2xl border border-slate-100/80 hover:border-blue-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  {val.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">{val.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Side - Copywriting & Stats */}
          <div className="lg:col-span-6 text-left flex flex-col items-start">
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-3">
              Tentang Coding Studio
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
              Partner IT Profesional untuk <br className="hidden sm:inline" />
              Menjawab Tantangan Digital Anda
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6 font-normal">
              Coding Studio Software House berdedikasi untuk membantu digitalisasi bisnis, sekolah, instansi pemerintah, dan startup skala kecil hingga menengah. Kami menyadari bahwa setiap bisnis memiliki kebutuhan unik yang tidak bisa dipenuhi hanya dengan template instan biasa.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8 font-normal">
              Kami memadukan keahlian teknik clean code, estetika UI/UX premium yang modern, serta strategi fungsionalitas sistem yang intuitif. Kami siap berkolaborasi erat untuk menghadirkan dashboard admin, web portal, landing page, maupun sistem manajemen internal terbaik.
            </p>

            {/* Statistics Row */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-slate-100 w-full">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-start">
                  <span className="text-2xl md:text-3xl font-extrabold text-blue-600 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] md:text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

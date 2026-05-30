import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "H. Budi Santoso, S.Pd., M.Si.",
      role: "Kepala Sekolah Yayasan Harapan",
      avatarInitials: "BS",
      avatarBg: "from-blue-500 to-indigo-600",
      content: "Manajemen e-learning dan absensi digital di sekolah kami awalnya sangat menyita waktu karena dikerjakan manual. Coding Studio membuatkan portal kustom yang sangat ramah pengguna bahkan bagi guru-guru kami yang sudah senior. Dukungan teknis pasca-serah-terima juga sangat sigap!",
      rating: 5,
    },
    {
      name: "Rian Hermansyah",
      role: "Pemilik FreshToko Swalayan",
      avatarInitials: "RH",
      avatarBg: "from-emerald-500 to-teal-600",
      content: "Landing page e-commerce buatan Coding Studio yang terintegrasi checkout langsung ke WhatsApp melesatkan omzet kami hingga 40% dalam 2 bulan pertama! Pelanggan senang karena tidak perlu mengisi formulir panjang. Cukup pilih belanjaan, lalu klik, pesanan langsung masuk ke chat kami.",
      rating: 5,
    },
    {
      name: "Sarah Olivia",
      role: "Co-Founder & COO Fintech Growth",
      avatarInitials: "SO",
      avatarBg: "from-purple-500 to-pink-600",
      content: "Kami butuh dashboard admin interaktif untuk rekapitulasi data keuangan bulanan sebelum dipresentasikan kepada investor. Kinerja Coding Studio melampaui ekspektasi kami. Kodenya bersih, visualisasi grafik datanya interaktif, dan kecepatannya memuaskan. Software House bintang lima!",
      rating: 5,
    },
  ];

  return (
    <section id="testimoni" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background soft blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-50 rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-3 block">
            Testimoni Klien
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Dipercaya Oleh Mitra Hebat Kami
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Kepuasan dan kelancaran operasional sistem digital Anda adalah komitmen utama kami. <br className="hidden md:inline" />
            Berikut adalah ulasan tulus dari para pelaku UMKM, kepala sekolah, dan founder startup.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="group bg-slate-50/50 hover:bg-white rounded-3xl border border-slate-100 p-8 flex flex-col items-start hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 text-left relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-slate-200 group-hover:text-blue-100 transition-colors duration-300">
                <Quote className="w-8 h-8 transform rotate-180 fill-current" />
              </div>

              {/* Stars rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(rev.rating)].map((_, sidx) => (
                  <Star key={sidx} className="w-4 h-4 text-amber-400 fill-current" />
                ))}
              </div>

              {/* Review Content */}
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-8 font-normal flex-1 italic">
                "{rev.content}"
              </p>

              {/* User profile section */}
              <div className="flex items-center gap-3.5 mt-auto pt-6 border-t border-slate-100/80 w-full">
                {/* CSS Avatar Circle */}
                <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${rev.avatarBg} flex items-center justify-center text-white font-extrabold text-xs shadow-sm flex-shrink-0`}>
                  {rev.avatarInitials}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm leading-snug">
                    {rev.name}
                  </h4>
                  <p className="text-slate-400 text-[10px] font-semibold tracking-wider uppercase mt-0.5">
                    {rev.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      q: "Berapa lama estimasi waktu pengerjaan website atau sistem?",
      a: "Waktu pengerjaan disesuaikan dengan tingkat kerumitan sistem. Landing page konversi tinggi biasanya selesai dalam 3-7 hari kerja. Website profil instansi atau portal sekolah berkisar antara 2-3 minggu. Sedangkan dashboard admin dan sistem manajemen internal kustom membutuhkan waktu 4-8 minggu. Jadwal timeline lengkap akan kami sepakati bersama di awal kontrak.",
    },
    {
      q: "Berapa biaya pembuatan sistem digital di Coding Studio?",
      a: "Kami menawarkan biaya investasi yang transparan dan kompetitif tanpa biaya tersembunyi. Karena kami tidak memakai template instan murahan, biaya ditentukan berdasarkan rincian fungsionalitas dan fitur yang Anda butuhkan. Kami akan menyusun dokumen proposal penawaran harga setelah melakukan sesi konsultasi gratis dengan Anda.",
    },
    {
      q: "Apakah kami mendapatkan akses penuh ke Source Code setelah selesai?",
      a: "Ya, 100%! Setelah proyek selesai dideploy dan diserahterimakan secara resmi, hak kepemilikan penuh atas source code program serta database adalah milik Anda sepenuhnya. Kami juga akan menyerahkan dokumentasi teknis sederhana untuk memudahkan Anda atau tim IT internal Anda dalam mengelolanya kelak.",
    },
    {
      q: "Bagaimana dengan jaminan maintenance dan perbaikan jika terjadi error?",
      a: "Setiap proyek dari Coding Studio mendapatkan garansi gratis maintenance bebas bug selama 3 bulan pertama sejak aplikasi online. Setelah masa garansi habis, kami juga menyediakan layanan support opsional bulanan/tahunan yang terjangkau untuk pemantauan server, pembaruan security patch, dan penambahan minor fitur.",
    },
    {
      q: "Apakah website/sistem yang dibuat aman dan bisa dibuka di HP?",
      a: "Tentu saja. Semua platform digital buatan kami menerapkan standar mobile-first design sehingga otomatis tampil rapi dan ergonomis di seluruh jenis HP, tablet, maupun desktop. Untuk keamanan, kami menggunakan Next.js App Router terbaru yang dilengkapi perlindungan proteksi server-side bawaan, enkripsi password, serta database terstruktur demi mengamankan data penting Anda.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50/50 relative overflow-hidden scroll-mt-24">
      {/* Background blur highlight */}
      <div className="absolute top-1/3 -right-48 w-80 h-80 bg-blue-100 rounded-full filter blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-3 block">
            FAQ (Tanya Jawab)
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Menjawab keraguan Anda. Kami merangkum beberapa hal penting yang sering ditanyakan <br className="hidden md:inline" />
            oleh calon klien kami sebelum mempercayakan proyek mereka kepada Coding Studio.
          </p>
        </div>

        {/* FAQ Accordions List */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-blue-200 shadow-md shadow-blue-500/5"
                    : "border-slate-100 hover:border-slate-200 shadow-sm"
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none group"
                >
                  <div className="flex items-center gap-3.5">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${
                      isOpen ? "text-blue-600" : "text-slate-400 group-hover:text-blue-500"
                    }`} />
                    <span className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                      {faq.q}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 bg-blue-50 text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Content Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-slate-50" : "max-h-0"
                  }`}
                >
                  <p className="p-5 sm:p-6 text-slate-600 text-xs sm:text-sm leading-relaxed font-normal bg-slate-50/30">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

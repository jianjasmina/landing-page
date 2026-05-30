import { MessageSquare, ArrowRight, Play, Server, Monitor, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-white pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-36 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute top-1/3 -right-36 w-80 h-80 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content - Left 7 columns on large screens */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Promo Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs md:text-sm font-semibold mb-6 shadow-sm">
              <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600 animate-ping" />
              <span>✨ Partner IT Terpercaya UMKM, Sekolah & Startup</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight md:leading-[1.15] mb-6">
              Wujudkan Sistem Digital <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Profesional & Kustom
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mb-8">
              Coding Studio membantu UMKM, Sekolah, Instansi, dan Startup membangun website premium, landing page modern, dashboard admin interaktif, serta sistem internal kustom yang aman, cepat, dan responsif.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20tertarik%20untuk%20konsultasi%20pembuatan%20website%2Fsistem%20internal."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:shadow-emerald-600/30 hover:bg-emerald-500 hover:-translate-y-0.5 active:scale-98 transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Konsultasi Gratis via WhatsApp</span>
              </a>
              
              <a
                href="#portfolio"
                className="group flex items-center justify-center gap-2 px-8 py-4 border-2 border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600 font-bold rounded-2xl bg-white/50 backdrop-blur-sm transition-all duration-300"
              >
                <span>Lihat Portfolio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Trust points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 w-full pt-8 border-t border-slate-100">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Desain Unik & Custom</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Clean Code & Cepat</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Support Selamanya</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase - Right 5 columns on large screens */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
            {/* Background glowing rings */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-cyan-500/10 rounded-3xl filter blur-2xl transform rotate-3 scale-105 pointer-events-none" />
            
            {/* Pure HTML/CSS Premium App Mockup */}
            <div className="w-full max-w-[460px] bg-slate-900 rounded-3xl shadow-2xl shadow-slate-900/40 border border-slate-800 overflow-hidden transform hover:-translate-y-2 hover:rotate-1 transition-all duration-500 relative">
              {/* Browser window controls */}
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center gap-2 justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="bg-slate-900/60 rounded-md text-[10px] text-slate-500 px-6 py-0.5 border border-slate-800/80">
                  admin.codingstudio.id
                </div>
                <div className="w-4" /> {/* spacer */}
              </div>

              {/* Mockup App Interface */}
              <div className="p-5 flex gap-4 text-left font-sans text-xs">
                {/* Mockup Sidebar */}
                <div className="w-1/4 hidden sm:flex flex-col gap-3 text-slate-400">
                  <div className="font-extrabold text-[10px] text-slate-300 uppercase tracking-wider mb-1">Menu Utama</div>
                  <div className="bg-blue-600/10 text-blue-400 px-2 py-1.5 rounded-lg font-semibold flex items-center gap-1.5">
                    <Monitor className="w-3 h-3" /> Dashboard
                  </div>
                  <div className="hover:text-slate-200 px-2 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors">
                    <Server className="w-3 h-3" /> Database
                  </div>
                  <div className="hover:text-slate-200 px-2 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors">
                    <ShieldCheck className="w-3 h-3" /> Keamanan
                  </div>
                </div>

                {/* Mockup Content Area */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Cards Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-800/40 border border-slate-800 p-3 rounded-xl">
                      <div className="text-[10px] text-slate-400">Omzet UMKM</div>
                      <div className="text-base font-bold text-white mt-1">+Rp 24.8M</div>
                      <div className="text-[8px] text-emerald-400 font-semibold mt-0.5">↑ 18.2% bulan ini</div>
                    </div>
                    <div className="bg-slate-800/40 border border-slate-800 p-3 rounded-xl">
                      <div className="text-[10px] text-slate-400">Siswa Terdaftar</div>
                      <div className="text-base font-bold text-white mt-1">1,824 Anak</div>
                      <div className="text-[8px] text-blue-400 font-semibold mt-0.5">Sistem Internal Sekolah</div>
                    </div>
                  </div>

                  {/* Analytic Graph Mockup */}
                  <div className="bg-slate-800/40 border border-slate-800 p-3 rounded-xl flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white text-[10px]">Statistik Efisiensi Sistem</span>
                      <span className="bg-emerald-500/10 text-emerald-400 text-[8px] px-1.5 py-0.5 rounded font-semibold">99.98% Uptime</span>
                    </div>
                    {/* Graph bar container */}
                    <div className="h-16 flex items-end justify-between gap-1 pt-2">
                      <div className="bg-blue-600/30 w-full h-8 rounded-sm hover:bg-blue-600 transition-colors" />
                      <div className="bg-blue-600/30 w-full h-12 rounded-sm hover:bg-blue-600 transition-colors" />
                      <div className="bg-blue-600/30 w-full h-9 rounded-sm hover:bg-blue-600 transition-colors" />
                      <div className="bg-blue-600/50 w-full h-14 rounded-sm hover:bg-blue-600 transition-colors" />
                      <div className="bg-blue-500 w-full h-16 rounded-sm" />
                    </div>
                  </div>

                  {/* Floating Action / Developer Snippet */}
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[9px] font-mono text-emerald-400 flex flex-col gap-1 overflow-x-hidden">
                    <div><span className="text-purple-400">const</span> app = <span className="text-yellow-400">createApp</span>(<span className="text-slate-300">"CodingStudio"</span>);</div>
                    <div>app.<span className="text-blue-400">optimizeSpeed</span>(); <span className="text-slate-500">// 100 PageSpeed</span></div>
                    <div>app.<span className="text-blue-400">deploy</span>({`{ secured: `}<span className="text-amber-400">true</span>{` }`});</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro decorative element: Float feedback card */}
            <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg border border-slate-100 hidden sm:flex items-center gap-2 max-w-[190px]">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 font-bold text-xs">
                ★
              </div>
              <div className="text-[10px] text-left">
                <p className="font-bold text-slate-900">100% Kepuasan</p>
                <p className="text-slate-500">UMKM, Instansi, & Startup</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

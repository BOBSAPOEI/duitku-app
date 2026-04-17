'use client';

import { useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import SpendingChart from "@/components/SpendingChart";
import { 
  BrainCircuit, 
  Download, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight, 
  X, 
  Wallet,
  Calendar,
  Tag,
  Sparkles,
  MessageCircle
} from "lucide-react";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fungsi Cetak PDF
  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="flex min-h-screen bg-[#FBFBFB] italic">
      <style jsx global>{`
        @media print {
          .no-print, .fixed, button, .fab-container { display: none !important; }
          body { background: white !important; }
          main { margin-left: 0 !important; padding: 0 !important; width: 100% !important; }
          .print-card { border: 1px solid #eee !important; box-shadow: none !important; }
          @page { size: A4 landscape; margin: 10mm; }
        }
      `}</style>

      {/* 1. Sidebar */}
      <div className="no-print">
        <Sidebar onNewEntry={() => setIsModalOpen(true)} />
      </div>

      <main className="flex-1 ml-64 p-8 max-w-7xl pb-32 relative">
        <div className="no-print">
          <Header />
        </div>

        {/* 2. Main Balance Card */}
        <div className="bg-white p-8 rounded-4xl border border-gray-100 mb-8 shadow-sm relative overflow-hidden print-card">
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                Saldo Kas Masjid <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-500 font-black">Terverifikasi</span>
              </p>
              <h1 className="text-6xl font-black text-[#1E1E1E] mt-3 tracking-tighter italic">142.850.000</h1>
            </div>
            <div className="flex gap-3 no-print">
              <button 
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-xs font-black text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
              >
                <Download size={14} /> Unduh PDF
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-[#B47B44] text-white px-5 py-2.5 rounded-xl text-xs font-black hover:bg-[#966536] shadow-lg shadow-orange-100 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus size={14} /> Catat Infaq
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 rounded-3xl border border-gray-50 bg-[#FBFBFB]">
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-black mb-3">Total Infaq</p>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-black text-[#1E1E1E]">Rp 52.340.000</p>
                <span className="text-[10px] text-green-500 font-black mb-1 flex items-center bg-green-50 px-2 py-0.5 rounded-full italic">
                  <ArrowUpRight size={10} /> 12%
                </span>
              </div>
            </div>
            <div className="p-6 rounded-3xl border border-gray-50 bg-[#FBFBFB]">
              <p className="text-[9px] text-red-400 uppercase tracking-widest font-black mb-3">Total Pengeluaran</p>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-black text-[#1E1E1E]">Rp 18.920.000</p>
                <span className="text-[10px] text-red-500 font-black mb-1 flex items-center bg-red-50 px-2 py-0.5 rounded-full italic">
                  <ArrowDownRight size={10} /> 5%
                </span>
              </div>
            </div>
            <div className="p-6 rounded-3xl border border-gray-50 bg-[#FBFBFB]">
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-black mb-3">Dana Tersedia</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-black text-[#1E1E1E]">Rp 33.420.000</p>
                <span className="text-[10px] bg-orange-100 text-[#B47B44] px-3 py-1 rounded-full font-black">Aktif</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div className="print-card rounded-4xl overflow-hidden shadow-sm border border-gray-100 bg-white">
               <SpendingChart />
            </div>
            
            <div className="bg-white p-8 rounded-4xl border border-gray-100 shadow-sm print-card">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="font-black text-xl text-[#1E1E1E]">Transaksi Terkini</h3>
                  <button className="text-[#B47B44] text-[10px] font-black uppercase tracking-widest hover:underline no-print">Lihat Semua</button>
               </div>
               <div className="space-y-6">
                  {[
                    { title: "Infaq Jumat Pekan-4", date: "12 April 2026", cat: "Kas Masjid", amount: "+ Rp 12.450.000", color: "green" },
                    { title: "Tagihan Listrik & Air", date: "10 April 2026", cat: "Operasional", amount: "- Rp 2.300.000", color: "red" },
                    { title: "Donasi Renovasi Atap", date: "10 April 2026", cat: "Pembangunan", amount: "+ Rp 25.000.000", color: "orange" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer">
                      <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                            item.color === 'green' ? 'bg-green-50 text-green-600' : 
                            item.color === 'red' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-[#B47B44]'
                          }`}>
                            {item.amount.startsWith('+') ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                          </div>
                          <div>
                            <p className="text-sm font-black text-[#1E1E1E]">{item.title}</p>
                            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-tighter">{item.date} • {item.cat}</p>
                          </div>
                      </div>
                      <p className={`text-sm font-black ${
                        item.color === 'green' ? 'text-green-600' : 
                        item.color === 'red' ? 'text-red-600' : 'text-[#B47B44]'
                      }`}>{item.amount}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-8">
             {/* 4. AI Insight (Sesuai Figma) */}
             <div className="bg-[#1E1E1E] p-8 rounded-[45px] text-white relative overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-125 transition-all duration-700">
                  <BrainCircuit size={120} />
                </div>
                <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-8">
                      <div className="w-10 h-10 bg-[#B47B44] rounded-xl flex items-center justify-center text-white">
                         <BrainCircuit size={20} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#B47B44]">AI Insights</span>
                   </div>
                   <h4 className="font-black text-2xl mb-4 leading-tight italic">"Bagaimana tren Infaq bulan depan?"</h4>
                   <p className="text-xs text-gray-400 leading-relaxed mb-10 font-bold uppercase tracking-wider opacity-80 italic">
                      Berdasarkan data 3 bulan terakhir, kami memprediksi kenaikan saldo sebesar 15% pada pekan Ramadhan mendatang.
                   </p>
                   <button className="w-full bg-white/5 border border-white/10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#B47B44] hover:text-white transition-all flex items-center justify-center gap-2 group cursor-pointer">
                      <Sparkles size={14} className="text-[#B47B44] group-hover:text-white" />
                      Mulai Analisis Cerdas
                   </button>
                </div>
             </div>

             {/* 5. Status Program */}
             <div className="bg-white p-8 rounded-4xl border border-gray-100 shadow-sm print-card">
                <h4 className="font-black text-[#1E1E1E] text-lg mb-8 uppercase tracking-tight">Status Program</h4>
                <div className="space-y-8">
                  {[
                    { label: "Renovasi Menara", val: "82%", color: "bg-[#B47B44]" },
                    { label: "Program Santunan", val: "45%", color: "bg-[#5A6D5A]" },
                    { label: "Operasional Harian", val: "100%", color: "bg-[#1E1E1E]" }
                  ].map((prog, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[11px] font-black text-[#1E1E1E] uppercase">{prog.label}</span>
                        <span className="text-[11px] font-black text-[#B47B44]">{prog.val}</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                        <div className={`h-full ${prog.color} rounded-full transition-all duration-1000`} style={{ width: prog.val }}></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-12 pt-8 border-t border-dashed border-gray-100 text-center">
                   <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em] mb-2">Target Akhir Bulan</p>
                   <p className="text-3xl font-black text-[#1E1E1E]">Rp 250.000.000</p>
                </div>
             </div>

             {/* 6. Support Card (KONSUL) */}
             <div className="relative rounded-[45px] overflow-hidden aspect-square flex flex-col justify-end p-8 group cursor-pointer shadow-lg no-print">
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent z-10"></div>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" alt="Support" className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:scale-110 transition-all duration-700" />
                <div className="relative z-20 text-center">
                  <h4 className="text-white font-black text-lg mb-1 italic">Butuh Bantuan?</h4>
                  <p className="text-gray-300 text-[10px] mb-6 font-bold uppercase tracking-[0.2em]">Tim Pendamping Amanah</p>
                  <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2">
                    <MessageCircle size={16} /> Chat Support
                  </button>
                </div>
             </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-10 right-10 z-50 no-print fab-container">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-16 h-16 bg-[#B47B44] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#B47B44]/40 hover:scale-110 active:scale-95 transition-all cursor-pointer group"
          >
            <Plus size={32} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Modal Pop-up New Entry */}
        {isModalOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-6 no-print">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
            <div className="bg-white w-full max-w-md rounded-[45px] shadow-2xl relative z-20 overflow-hidden animate-in fade-in zoom-in duration-300">
              <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-[#FBFBFB]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#B47B44]/10 text-[#B47B44] rounded-2xl flex items-center justify-center"><Wallet size={24} /></div>
                  <div>
                    <h3 className="font-black text-xl text-[#1E1E1E]">Entry Baru</h3>
                    <p className="text-[9px] text-gray-400 font-black uppercase tracking-[0.2em]">Catat Kas Masjid</p>
                  </div>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-xl transition-all"><X size={24} /></button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Nominal Transaksi</label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-[#B47B44] text-xl">Rp</span>
                    <input type="number" placeholder="0" className="w-full pl-14 p-5 bg-gray-50 border-none rounded-2xl text-3xl font-black text-[#1E1E1E] focus:ring-2 focus:ring-[#B47B44]/20 outline-none" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Kategori</label>
                     <select className="w-full p-4 bg-gray-50 border-none rounded-2xl text-xs font-black text-gray-600 outline-none cursor-pointer">
                        <option>Infaq Jumat</option>
                        <option>Zakat Maal</option>
                        <option>Operasional</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Tanggal</label>
                     <input type="date" className="w-full p-4 bg-gray-50 border-none rounded-2xl text-xs font-black text-gray-600 outline-none cursor-pointer" />
                  </div>
                </div>
                <button className="w-full bg-[#1E1E1E] text-white py-5 rounded-[25px] font-black text-[11px] uppercase tracking-[0.3em] shadow-xl hover:bg-black transition-all">Simpan Entry</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
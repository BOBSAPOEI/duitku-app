'use client';

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { 
  BrainCircuit, TrendingUp, AlertTriangle, Zap, Target, 
  Plus, Quote, Sparkles, AlignLeft, ArrowDownLeft, 
  ArrowUpRight, Tag, Calendar as CalendarIcon
} from "lucide-react";

export default function AIInsightPage() {
  // 1. State Management untuk Form Catat Keuangan
  const [type, setType] = useState<'in' | 'out'>('in');
  const [displayAmount, setDisplayAmount] = useState("");
  const [category, setCategory] = useState("Zakat Maal");
  const [date, setDate] = useState("2026-04-17"); // Default tanggal hari ini
  const [note, setNote] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 2. Fungsi Format Nominal Otomatis (Menambahkan titik saat mengetik)
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // Hanya angka
    if (value === "") {
      setDisplayAmount("");
      return;
    }
    const formatted = new Intl.NumberFormat('id-ID').format(Number(value));
    setDisplayAmount(formatted);
  };

  // 3. Fungsi Simpan Transaksi
  const handleSave = () => {
    if (!displayAmount) {
      alert("Silakan masukkan nominal transaksi terlebih dahulu.");
      return;
    }
    
    setIsLoading(true);

    // Simulasi pengiriman data ke database
    setTimeout(() => {
      setIsLoading(false);
      alert("Alhamdulillah! Transaksi Berhasil Disimpan.");
      
      // Reset Form setelah berhasil
      setDisplayAmount("");
      setNote("");
    }, 1200);
  };

  return (
    <div className="flex min-h-screen bg-[#FBFBFB] italic text-[#1E1E1E]">
      {/* Background Decorative Gradient */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-[#B47B44]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <Sidebar />

      <main className="flex-1 ml-64 p-8 max-w-7xl relative z-10">
        <Header />

        <div className="mb-12">
          <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-2 block">Intelligence Portal</span>
          <h1 className="text-4xl font-black italic tracking-tighter text-[#1E1E1E]">Assalamu'alaikum, Satriadji</h1>
          <p className="text-[11px] text-gray-400 font-bold mt-2 uppercase tracking-wider">Kelola data keuangan masjid dengan bantuan AI Insight.</p>
        </div>

        <div className="grid grid-cols-12 gap-8">
          
          {/* KOLOM KIRI: FORM CATAT KEUANGAN */}
          <div className="col-span-4 bg-white/90 backdrop-blur-md p-8 rounded-[40px] border border-gray-100 shadow-sm h-fit sticky top-8">
            <div className="flex items-center gap-3 mb-8">
              <AlignLeft size={20} className="text-[#B47B44]" />
              <h3 className="font-bold text-lg">Catat Keuangan</h3>
            </div>
            
            <div className="flex flex-col gap-6">
              {/* Toggle Pemasukan/Pengeluaran */}
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setType('in')} className={`flex flex-col items-center justify-center gap-2 p-6 h-28 rounded-3xl border-2 transition-all cursor-pointer ${type === 'in' ? 'border-[#B47B44] bg-[#B47B44]/5 text-[#B47B44]' : 'border-gray-50 text-gray-300'}`}>
                  <ArrowDownLeft size={24} />
                  <span className="font-bold text-[9px] uppercase tracking-widest">Pemasukan</span>
                </button>
                <button onClick={() => setType('out')} className={`flex flex-col items-center justify-center gap-2 p-6 h-28 rounded-3xl border-2 transition-all cursor-pointer ${type === 'out' ? 'border-red-500 bg-red-50 text-red-600' : 'border-gray-50 text-gray-300'}`}>
                  <ArrowUpRight size={24} />
                  <span className="font-bold text-[9px] uppercase tracking-widest">Pengeluaran</span>
                </button>
              </div>

              {/* Input Nominal dengan Titik Otomatis */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Nominal (IDR)</label>
                <div className="relative">
                  <span className={`absolute left-6 top-1/2 -translate-y-1/2 font-bold text-lg ${type === 'out' ? 'text-red-400' : 'text-gray-400'}`}>Rp</span>
                  <input 
                    type="text" 
                    placeholder="0" 
                    value={displayAmount}
                    onChange={handleAmountChange}
                    className={`w-full pl-14 p-5 bg-gray-50/50 border-none rounded-2xl text-2xl font-bold outline-none transition-all ${type === 'out' ? 'text-red-600' : 'text-[#1E1E1E]'}`} 
                  />
                </div>
              </div>

              {/* Kategori */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Kategori & Proyek</label>
                <div className="relative text-[#1E1E1E]">
                  <Tag className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full pl-12 p-5 bg-gray-50/50 border-none rounded-2xl text-sm font-bold appearance-none outline-none cursor-pointer"
                  >
                    <option>Zakat Maal</option>
                    <option>Infaq Jumat</option>
                    <option>Operasional</option>
                    <option>Pembangunan</option>
                  </select>
                </div>
              </div>

              {/* Tanggal */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Tanggal Transaksi</label>
                <div className="relative text-[#1E1E1E]">
                  <CalendarIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-12 p-5 bg-gray-50/50 border-none rounded-2xl text-sm font-bold outline-none cursor-pointer" 
                  />
                </div>
              </div>

              {/* Keterangan */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Keterangan</label>
                <textarea 
                  placeholder="Contoh: Infaq hamba Allah..." 
                  rows={2} 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full p-5 bg-gray-50/50 border-none rounded-2xl text-sm font-medium outline-none resize-none focus:ring-1 focus:ring-[#B47B44]/10"
                ></textarea>
              </div>

              {/* Tombol Simpan dengan Status Loading */}
              <button 
                onClick={handleSave}
                disabled={isLoading}
                className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${isLoading ? 'opacity-70' : 'hover:scale-[1.02]'} ${type === 'out' ? 'bg-red-600 text-white shadow-red-100' : 'bg-[#B47B44] text-white shadow-orange-100'}`}
              >
                {isLoading ? (
                  <Sparkles className="animate-spin" size={20} />
                ) : (
                  <Plus size={20} strokeWidth={3} />
                )}
                {isLoading ? "Memproses..." : "Simpan Transaksi"}
              </button>
            </div>
          </div>

          {/* KOLOM KANAN: AI INSIGHTS & ANALYTICS */}
          <div className="col-span-8 space-y-10">
            {/* Card Utama: Anomali Biaya */}
            <div className="bg-[#2D1B0C] rounded-[45px] p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute -top-5 -right-5 opacity-10">
                <AlertTriangle size={240} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-10">
                  <div className="bg-[#B47B44] p-2 rounded-xl">
                    <AlertTriangle size={20} className="text-white" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#B47B44]">Urgent Analysis</span>
                </div>
                <div className="flex justify-between items-start gap-12">
                  <div className="flex-1">
                    <h2 className="text-4xl font-black mb-4 italic tracking-tighter leading-tight">Unusual Maintenance Outlay</h2>
                    <p className="text-[13px] text-gray-400 font-bold mb-10 uppercase tracking-wide opacity-80">Sistem mendeteksi kenaikan biaya listrik sebesar 42% di sektor 4. Segera periksa instalasi.</p>
                    <button className="bg-[#B47B44] text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-orange-900/40">Mulai Diagnosa</button>
                  </div>
                  <div className="w-40 h-40 bg-white/5 backdrop-blur-md rounded-[35px] flex flex-col items-center justify-center border border-white/10 shadow-2xl">
                    <span className="text-5xl font-black text-[#B47B44] italic tracking-tighter">+42%</span>
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-[0.2em] mt-2 text-center">Biaya Listrik</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Optimasi */}
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[45px] border border-gray-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-6 right-8 text-[44px] font-black text-[#B47B44]/10 italic">12.4%</div>
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-8 text-green-600"><Zap size={24} /></div>
                <h3 className="text-xl font-black mb-3 italic tracking-tight">Operational Optimization</h3>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest opacity-70 leading-relaxed">Gunakan vendor digital untuk menghemat kas Rp 4.2M pertahun.</p>
              </div>
              <div className="bg-white p-8 rounded-[45px] border border-gray-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-6 right-8 text-[44px] font-black text-[#B47B44]/10 italic">High</div>
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-8 text-[#B47B44]"><Target size={24} /></div>
                <h3 className="text-xl font-black mb-3 italic tracking-tight">Zakat Optimization</h3>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest opacity-70 leading-relaxed">Geser 15% beban operasional ke dana infaq untuk sektor pendidikan.</p>
              </div>
            </div>

            {/* Quote Kebijaksanaan */}
            <div className="text-center py-12 opacity-40">
               <div className="flex justify-center mb-6 text-[#B47B44]"><Quote size={40} /></div>
               <p className="text-2xl font-black italic text-[#1E1E1E] tracking-tight">"The best of people are those who are most beneficial to others."</p>
               <p className="text-[10px] font-black uppercase tracking-[0.5em] mt-4 text-gray-400">— PROPHETIC WISDOM</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
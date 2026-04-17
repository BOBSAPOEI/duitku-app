'use client';

import { useState, useMemo } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { 
  ArrowDownLeft, ArrowUpRight, Tag, Calendar as CalendarIcon, 
  AlignLeft, CheckCircle2, Search, Filter, MoreVertical, X, Plus,
  Heart, Hammer, GraduationCap, Zap, ChevronDown
} from "lucide-react";

export default function TransaksiPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [type, setType] = useState<'in' | 'out'>('in');
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Semua");
  const [visibleCount, setVisibleCount] = useState(4);
  
  // State untuk input nominal agar ada titiknya (koma ribuan)
  const [displayAmount, setDisplayAmount] = useState("");

  // Data transaksi sesuai referensi Figma
  const allTransactions = [
    { id: 1, title: 'Infaq Rutin Jumat', note: 'Infaq jamaah sholat jumat pekan ke-2', date: '2023-10-24', category: 'Infaq', sub: 'Kas Masjid Utama', amount: 12500000, status: 'VERIFIED', type: 'in', icon: <Heart size={20}/> },
    { id: 2, title: 'Renovasi Atap', note: 'Pembelian baja ringan dan upah tukang', date: '2023-10-22', category: 'Operasional', sub: 'Vendor Mandiri Jaya', amount: -4250000, status: 'PROJECT', type: 'out', icon: <Hammer size={20}/> },
    { id: 3, title: 'Zakat Profesi H. Slamet', note: 'Zakat maal periode Oktober 2023', date: '2023-10-21', category: 'Zakat', sub: 'Rekening BSI', amount: 2000000, status: 'VERIFIED', type: 'in', icon: <GraduationCap size={20}/> },
    { id: 4, title: 'Listrik & Air (PLN)', note: 'Tagihan operasional bulanan', date: '2023-10-20', category: 'Operasional', sub: 'Biaya Operasional', amount: -1120000, status: 'SUCCESS', type: 'out', icon: <Zap size={20}/> },
    { id: 5, title: 'Sedekah Subuh', note: 'Sedekah harian jamaah subuh', date: '2023-10-19', category: 'Infaq', sub: 'Kotak Amal', amount: 500000, status: 'VERIFIED', type: 'in', icon: <Heart size={20}/> },
  ];

  // Fungsi memformat input nominal saat mengetik
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // Ambil angka saja
    if (value === "") {
      setDisplayAmount("");
      return;
    }
    const formatted = new Intl.NumberFormat('id-ID').format(Number(value));
    setDisplayAmount(formatted);
  };

  const filteredTransactions = useMemo(() => {
    return allTransactions.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.note.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === "Semua" || t.category === activeTab;
      return matchesSearch && matchesTab;
    }).slice(0, visibleCount);
  }, [searchQuery, activeTab, visibleCount]);

  // Format IDR untuk List Transaksi
  const formatIDR = (num: number) => {
    const absNum = Math.abs(num);
    const formatted = new Intl.NumberFormat('id-ID').format(absNum);
    return (num >= 0 ? "+ Rp " : "- Rp ") + formatted;
  };

  return (
    <div className="flex min-h-screen bg-[#FBFBFB] relative overflow-hidden italic">
      {/* Decorative Aesthetic Background */}
      <div className="absolute top-[-10%] left-[-5%] w-125 h-125 bg-[#B47B44]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-150 h-150 bg-green-500/5 rounded-full blur-[150px] pointer-events-none" />

      <Sidebar onNewEntry={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

      <main className="flex-1 ml-64 p-8 max-w-7xl relative z-10">
        <Header />

        {/* Header Section */}
        <div className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-[#1E1E1E] tracking-tight italic">Manajemen Transaksi</h1>
            <p className="text-sm text-gray-400 mt-2 font-medium italic">Kelola arus kas masuk dan keluar dengan transparansi penuh.</p>
          </div>
          <div className="bg-[#E8F5E9] text-[#2E7D32] px-4 py-2 rounded-2xl flex items-center gap-2 border border-green-100 font-bold shadow-sm">
            <CheckCircle2 size={16} />
            <span className="text-[10px] uppercase tracking-wider">Amanah Verified</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* FORM KIRI: Catat Keuangan */}
          <div className="lg:col-span-5 bg-white/80 backdrop-blur-md p-8 rounded-[40px] border border-gray-100 shadow-sm h-fit sticky top-8">
            <div className="flex items-center gap-3 mb-8 text-[#1E1E1E]">
              <AlignLeft size={20} className="text-[#B47B44]" />
              <h3 className="font-bold text-lg">Catat Keuangan</h3>
            </div>
            
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setType('in')} className={`flex flex-col items-center justify-center gap-2 p-6 h-28 rounded-4xl border-2 transition-all cursor-pointer ${type === 'in' ? 'border-[#B47B44] bg-[#B47B44]/5 text-[#B47B44]' : 'border-gray-50 text-gray-300'}`}>
                  <ArrowDownLeft size={28} />
                  <span className="font-bold text-[10px] uppercase tracking-widest">Pemasukan</span>
                </button>
                <button onClick={() => setType('out')} className={`flex flex-col items-center justify-center gap-2 p-6 h-28 rounded-4xl border-2 transition-all cursor-pointer ${type === 'out' ? 'border-red-500 bg-red-50 text-red-600' : 'border-gray-50 text-gray-300'}`}>
                  <ArrowUpRight size={28} />
                  <span className="font-bold text-[10px] uppercase tracking-widest">Pengeluaran</span>
                </button>
              </div>

              {/* INPUT NOMINAL DENGAN FORMAT TITIK */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Nominal (IDR)</label>
                <div className="relative">
                  <span className={`absolute left-6 top-1/2 -translate-y-1/2 font-bold text-lg ${type === 'out' ? 'text-red-400' : 'text-gray-400'}`}>Rp</span>
                  <input 
                    type="text" 
                    placeholder="0" 
                    value={displayAmount}
                    onChange={handleAmountChange}
                    className={`w-full pl-14 p-5 bg-gray-50/50 border-none rounded-2xl text-2xl font-bold outline-none transition-all ${type === 'out' ? 'text-red-600 focus:ring-2 focus:ring-red-100' : 'text-[#1E1E1E] focus:ring-2 focus:ring-[#B47B44]/10'}`} 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Kategori & Proyek</label>
                <div className="relative text-[#1E1E1E]">
                  <Tag className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <select className="w-full pl-12 p-5 bg-gray-50/50 border-none rounded-2xl text-sm font-bold appearance-none outline-none cursor-pointer">
                    <option>Infaq Jumat</option>
                    <option>Zakat Maal</option>
                    <option>Operasional</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Tanggal Transaksi</label>
                <div className="relative text-[#1E1E1E]">
                  <CalendarIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="date" className="w-full pl-12 p-5 bg-gray-50/50 border-none rounded-2xl text-sm font-bold outline-none cursor-pointer" />
                </div>
              </div>

              <div className="flex flex-col gap-2 text-[#1E1E1E]">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Keterangan</label>
                <textarea placeholder="Detail transaksi..." rows={3} className="w-full p-5 bg-gray-50/50 border-none rounded-2xl text-sm font-medium outline-none resize-none focus:ring-1 focus:ring-[#B47B44]/10"></textarea>
              </div>

              <button onClick={() => setIsSuccess(true)} className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${type === 'out' ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-100' : 'bg-[#B47B44] hover:bg-[#966536] text-white shadow-orange-100'}`}>
                <Plus size={20} strokeWidth={3} /> Simpan Transaksi
              </button>
            </div>
          </div>

          {/* LIST KANAN */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center bg-white/60 backdrop-blur-sm p-2 rounded-4xl border border-gray-100 shadow-sm">
                <div className="flex gap-1">
                  {['Semua', 'Infaq', 'Zakat', 'Operasional'].map((tab) => (
                    <button 
                      key={tab} 
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-3 rounded-2xl text-[11px] font-bold transition-all cursor-pointer ${activeTab === tab ? 'bg-[#1E1E1E] text-white shadow-md' : 'text-gray-400 hover:bg-gray-50'}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => setShowAdvanced(true)}
                  className="flex items-center gap-2 px-5 py-2 text-[#B47B44] font-bold text-[11px] hover:bg-orange-50 rounded-2xl transition-all cursor-pointer"
                >
                  <Filter size={14} /> Advanced
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input 
                  type="text" 
                  placeholder="Cari data amanah..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-white/80 border border-gray-100 rounded-4xl text-sm outline-none shadow-sm focus:ring-2 focus:ring-[#B47B44]/5 text-[#1E1E1E]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {filteredTransactions.map((t) => (
                <div key={t.id} className="bg-white/90 backdrop-blur-sm p-6 rounded-[40px] border border-gray-100 flex items-center justify-between hover:shadow-md transition-all group cursor-pointer shadow-sm">
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${t.type === 'in' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FBE9E7] text-[#D84315]'}`}>
                      {t.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-[#1E1E1E]">
                        <p className="font-bold text-base">{t.title}</p>
                        <span className={`text-[9px] font-black px-3 py-1 rounded-full tracking-tighter uppercase ${t.status === 'VERIFIED' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF3E0] text-[#EF6C00]'}`}>{t.status}</span>
                      </div>
                      <p className="text-[11px] text-[#B47B44] font-bold mt-1 line-clamp-1">{t.note}</p>
                      <p className="text-[11px] text-gray-400 font-medium mt-0.5">{t.date} • {t.sub}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className={`font-bold text-xl tracking-tight ${t.type === 'in' ? 'text-[#2E7D32]' : 'text-[#1E1E1E]'}`}>
                      {formatIDR(t.amount)}
                    </p>
                    <button className="text-gray-200 hover:text-gray-500 cursor-pointer"><MoreVertical size={20} /></button>
                  </div>
                </div>
              ))}

              {/* Tombol Lihat 25 Transaksi Lainnya */}
              {allTransactions.length > visibleCount && (
                <div className="text-center pt-6 pb-4">
                  <button 
                    onClick={() => setVisibleCount(prev => prev + 25)}
                    className="group flex flex-col items-center gap-2 mx-auto cursor-pointer"
                  >
                    <span className="text-[10px] font-black text-[#B47B44] uppercase tracking-[0.4em] transition-all group-hover:tracking-[0.6em]">
                      Lihat 25 Transaksi Lainnya
                    </span>
                    <div className="w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-sm text-[#B47B44] group-hover:translate-y-1 transition-transform">
                      <ChevronDown size={20} />
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
'use client';

import { useState, useMemo } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { 
  TrendingUp, TrendingDown, Wallet, Calendar, 
  Download, ChevronRight, CheckCircle2, ChevronDown, Printer, X
} from "lucide-react";

export default function LaporanPage() {
  const [filterMode, setFilterMode] = useState<'Semua' | 'Harian'>('Semua');
  const [visibleCount, setVisibleCount] = useState(5);
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-03-31");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handlePrint = () => { window.print(); };

  const statusData = [
    { label: "TOTAL PEMASUKAN", amount: "Rp 128.450.000", trend: "+12.5%", color: "text-green-600", bg: "bg-white", icon: <TrendingUp className="text-green-500" /> },
    { label: "TOTAL PENGELUARAN", amount: "Rp 42.120.000", trend: "-4.2%", color: "text-red-600", bg: "bg-white", icon: <TrendingDown className="text-red-500" /> },
    { label: "SALDO BERSIH (EBIT)", amount: "Rp 86.330.000", trend: "Segar & Terjaga", color: "text-white", bg: "bg-[#B47B44]", icon: <Wallet className="text-white/80" /> },
  ];

  const allTransactions = [
    { date: "24 Mar 2024", cat: "INFAQ JUMAT", note: "Kotak Amal Masjid - Pekan 3", status: "Verified", val: "+ Rp 14.250.000", vColor: "text-green-600", isToday: true },
    { date: "22 Mar 2024", cat: "OPERASIONAL", note: "Tagihan Listrik & Internet Bulanan", status: "Verified", val: "- Rp 3.420.000", vColor: "text-red-600", isToday: false },
    { date: "21 Mar 2024", cat: "DANA KHUSUS", note: "Donasi Pembangunan Kubah Baru", status: "Verified", val: "+ Rp 50.000.000", vColor: "text-[#B47B44]", isToday: false },
    { date: "20 Mar 2024", cat: "ZAKAT", note: "Zakat Mal H. Ahmad", status: "Verified", val: "+ Rp 5.000.000", vColor: "text-green-600", isToday: false },
    { date: "19 Mar 2024", cat: "OPERASIONAL", note: "Pembelian Alat Kebersihan", status: "Verified", val: "- Rp 450.000", vColor: "text-red-600", isToday: false },
  ];

  const displayData = useMemo(() => {
    const filtered = filterMode === 'Semua' 
      ? allTransactions 
      : allTransactions.filter(t => t.isToday);
    return filtered.slice(0, visibleCount);
  }, [filterMode, visibleCount]);

  // Formatter tanggal untuk tampilan header
  const formatDateDisplay = (dateStr: string) => {
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('id-ID', options);
  };

  return (
    <div className="flex min-h-screen bg-[#FBFBFB] relative overflow-hidden italic">
      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          main { margin-left: 0 !important; padding: 0 !important; width: 100% !important; }
          .print-container { box-shadow: none !important; border: 1px solid #eee !important; border-radius: 20px !important; }
          @page { size: A4 landscape; margin: 10mm; }
        }
      `}</style>

      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-5%] w-150 h-150 bg-[#B47B44]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="no-print"><Sidebar /></div>

      <main className="flex-1 ml-64 p-8 max-w-7xl relative z-10 print:m-0 print:p-0">
        <div className="no-print"><Header /></div>

        {/* Page Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <nav className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 no-print">
              <span>UTAMA</span> <ChevronRight size={10} /> <span>LAPORAN KEUANGAN</span>
            </nav>
            <h1 className="text-4xl font-bold text-[#1E1E1E]">Laporan Keuangan</h1>
          </div>

          <div className="flex items-center gap-3 no-print">
            {/* Date Range Picker Interaktif */}
            <div className="relative">
              <button 
                onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                className="bg-white border border-gray-100 px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-sm text-xs font-bold hover:bg-gray-50 transition-all"
              >
                <Calendar size={16} className="text-[#B47B44]" />
                <span>{formatDateDisplay(startDate)} - {formatDateDisplay(endDate)}</span>
              </button>

              {isCalendarOpen && (
                <div className="absolute top-full right-0 mt-3 bg-white p-6 rounded-[30px] shadow-2xl border border-gray-100 z-50 w-80 animate-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pilih Rentang</span>
                    <button onClick={() => setIsCalendarOpen(false)}><X size={16} className="text-gray-300" /></button>
                  </div>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-bold text-[#B47B44] ml-1">DARI TANGGAL</label>
                      <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold outline-none border-none" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-bold text-[#B47B44] ml-1">SAMPAI TANGGAL</label>
                      <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full bg-gray-50 p-3 rounded-xl text-xs font-bold outline-none border-none" />
                    </div>
                    <button onClick={() => setIsCalendarOpen(false)} className="w-full bg-[#1E1E1E] text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest mt-2">Terapkan</button>
                  </div>
                </div>
              )}
            </div>

            <button onClick={handlePrint} className="bg-[#1E1E1E] text-white px-5 py-2.5 rounded-2xl flex items-center gap-2 text-xs font-bold hover:bg-black transition-all shadow-lg shadow-gray-200">
              <Printer size={16} /> Export PDF
            </button>
          </div>
        </div>

        {/* Top Cards Summary */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          {statusData.map((item, idx) => (
            <div key={idx} className={`${item.bg} p-8 rounded-[35px] border border-gray-100 shadow-sm relative overflow-hidden group print-container`}>
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-4 ${idx === 2 ? 'text-white/70' : 'text-gray-400'}`}>{item.label}</p>
              <h2 className={`text-2xl font-black mb-2 ${idx === 2 ? 'text-white' : 'text-[#1E1E1E]'}`}>{item.amount}</h2>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold ${idx === 2 ? 'text-white/80' : item.color}`}>{item.trend}</span>
                <span className={`text-[10px] font-medium ${idx === 2 ? 'text-white/40' : 'text-gray-300'}`}>vs bulan lalu</span>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="grid grid-cols-12 gap-8 mb-10 print:block">
          <div className="col-span-8 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm print-container print:mb-8">
            <h3 className="font-bold text-lg text-[#1E1E1E] mb-10">Arus Kas Bulanan</h3>
            <div className="h-50 w-full flex items-end justify-between px-4 border-b border-gray-50 pb-2">
              {[40, 70, 45, 90, 65, 80].map((h, i) => (
                <div key={i} className="flex gap-2 items-end h-full group">
                  <div style={{ height: `${h}%` }} className="w-8 bg-[#B47B44] rounded-t-lg transition-all group-hover:brightness-110" />
                  <div style={{ height: `${h/2}%` }} className="w-8 bg-gray-100 rounded-t-lg transition-all" />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-[9px] font-black text-gray-300 uppercase tracking-widest">
              <span>Jan</span> <span>Feb</span> <span>Mar</span> <span>Apr</span> <span>Mei</span> <span>Jun</span>
            </div>
          </div>

          <div className="col-span-4 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm print-container print:hidden">
            <h3 className="font-bold text-lg text-[#1E1E1E] mb-8">Alokasi Dana</h3>
            <div className="space-y-5">
              {[
                { lab: "Zakat & Infaq", val: "Rp 64.1M", dot: "bg-[#B47B44]" },
                { lab: "Operasional", val: "Rp 12.1M", dot: "bg-[#1E1E1E]" },
                { lab: "Renovasi", val: "Rp 9.5M", dot: "bg-gray-100" },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${row.dot}`} />
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{row.lab}</span>
                  </div>
                  <span className="text-xs font-bold text-[#1E1E1E]">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabel Transaksi Terverifikasi */}
        <div className="bg-white p-10 rounded-[45px] border border-gray-100 shadow-sm print-container">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-xl text-[#1E1E1E]">Transaksi Terverifikasi</h3>
            <div className="flex gap-2 no-print bg-gray-50 p-1 rounded-xl">
              <button onClick={() => setFilterMode('Semua')} className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${filterMode === 'Semua' ? 'bg-white text-[#1E1E1E] shadow-sm' : 'text-gray-400'}`}>Semua</button>
              <button onClick={() => setFilterMode('Harian')} className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${filterMode === 'Harian' ? 'bg-white text-[#1E1E1E] shadow-sm' : 'text-gray-400'}`}>Harian</button>
            </div>
          </div>
          
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] border-b border-gray-50">
                <th className="pb-6">Tanggal</th>
                <th className="pb-6">Kategori</th>
                <th className="pb-6">Keterangan</th>
                <th className="pb-6 text-right">Jumlah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {displayData.map((row, i) => (
                <tr key={i} className="group hover:bg-gray-50/50 transition-all">
                  <td className="py-6 text-xs font-bold text-gray-400">{row.date}</td>
                  <td className="py-6">
                    <span className="bg-orange-50 text-[#B47B44] px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tighter">{row.cat}</span>
                  </td>
                  <td className="py-6 text-xs font-bold text-[#1E1E1E]">{row.note}</td>
                  <td className={`py-6 text-right font-black text-sm ${row.vColor}`}>{row.val}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {allTransactions.length > displayData.length && (
            <button 
              onClick={() => setVisibleCount(prev => prev + 5)}
              className="w-full mt-8 py-4 border border-dashed border-gray-200 rounded-2xl text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] hover:bg-gray-50 transition-all no-print flex items-center justify-center gap-2"
            >
              Lihat Semua Transaksi <ChevronDown size={14} />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
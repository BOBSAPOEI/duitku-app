import { Search, Bell, ChevronDown } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between mb-10">
      {/* Search Bar - Menggunakan w-96 sesuai permintaanmu */}
      <div className="relative w-96">
        <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
          <Search size={18} />
        </span>
        <input 
          type="text" 
          placeholder="Cari transaksi, laporan..." 
          className="w-full bg-white border border-gray-100 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-[#B47B44]/10 transition-all text-sm outline-none"
        />
      </div>

      {/* Right Side: Icons & Profile */}
      <div className="flex items-center gap-6">
        {/* Notification - Menggunakan skema warna Amanah Ledger */}
        <button className="relative p-2.5 text-gray-400 hover:bg-white hover:text-[#B47B44] rounded-xl transition-all border border-transparent hover:border-gray-100 shadow-sm sm:shadow-none">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Profile Section */}
        <div className="flex items-center gap-3 pl-6 border-l border-gray-100 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-[#1E1E1E] group-hover:text-[#B47B44] transition-colors">Satriadji</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Bendahara Utama</p>
          </div>
          
          {/* Avatar box sesuai dengan box 'DK' di Sidebar */}
          <div className="w-11 h-11 bg-[#B47B44]/5 rounded-xl flex items-center justify-center text-[#B47B44] font-bold border border-[#B47B44]/10 shadow-sm overflow-hidden transition-transform group-hover:scale-105">
            S
          </div>
          
          <ChevronDown size={16} className="text-gray-400 group-hover:text-[#B47B44] transition-colors" />
        </div>
      </div>
    </header>
  );
}
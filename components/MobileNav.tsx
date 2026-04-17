import { LayoutDashboard, Wallet, FileText, Calendar } from 'lucide-react';

export default function MobileNav() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col items-center text-[#B47B44]">
        <LayoutDashboard size={20} />
        <span className="text-[10px] font-bold mt-1">Home</span>
      </div>
      <div className="flex flex-col items-center text-gray-400">
        <Wallet size={20} />
        <span className="text-[10px] mt-1">Transaksi</span>
      </div>
      <div className="flex flex-col items-center text-gray-400">
        <FileText size={20} />
        <span className="text-[10px] mt-1">Laporan</span>
      </div>
      <div className="flex flex-col items-center text-gray-400">
        <Calendar size={20} />
        <span className="text-[10px] mt-1">Kegiatan</span>
      </div>
    </div>
  );
}
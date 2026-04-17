'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Wallet, 
  FileText, 
  Calendar, 
  BrainCircuit, 
  HelpCircle, 
  LogOut,
  Plus 
} from 'lucide-react';

interface SidebarProps {
  onNewEntry?: () => void;
}

export default function Sidebar({ onNewEntry }: SidebarProps) {
  const pathname = usePathname();

  const menus = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Transaksi', icon: Wallet, path: '/transaksi' },
    { name: 'Laporan', icon: FileText, path: '/laporan' },
    { name: 'Kegiatan', icon: Calendar, path: '/kegiatan' },
    { name: 'AI Insight', icon: BrainCircuit, path: '/ai-insight' },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col p-6 fixed left-0 top-0 z-50">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-9 h-9 bg-[#B47B44] rounded-xl flex items-center justify-center text-white font-bold shadow-sm shadow-orange-200">
          DK
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-[#1E1E1E] leading-tight">DKM Al-Bayan</span>
          <span className="text-[10px] text-gray-400 font-medium">Amanah Ledger</span>
        </div>
      </div>
      
      <nav className="flex-1 space-y-2">
        {menus.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link href={item.path} key={item.name}>
              <div className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all duration-200 group mb-1 ${
                isActive ? 'bg-[#B47B44]/10 text-[#B47B44]' : 'text-gray-400 hover:bg-gray-50'
              }`}>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>{item.name}</span>
              </div>
            </Link>
          );
        })}

        <button 
          onClick={onNewEntry}
          className="w-full mt-6 flex items-center justify-center gap-2 bg-[#B47B44] text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-orange-100 hover:bg-[#966536] transition-all cursor-pointer border-none"
        >
          <Plus size={18} strokeWidth={3} />
          <span className="text-sm">New Entry</span>
        </button>
      </nav>

      <div className="pt-6 space-y-1 border-t border-gray-100">
        <div className="flex items-center gap-3 p-3 text-gray-400 hover:text-gray-600 cursor-pointer text-sm font-medium transition-colors">
          <HelpCircle size={20} />
          <span>Bantuan</span>
        </div>
        <div className="flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-2xl cursor-pointer text-sm font-bold transition-all">
          <LogOut size={20} />
          <span>Keluar</span>
        </div>
      </div>
    </aside>
  );
}
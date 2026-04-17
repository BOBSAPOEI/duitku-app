'use client';

import { useState, useMemo } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { 
  Plus, Users, Activity, BarChart3, ChevronRight, 
  MapPin, Clock, ArrowUpRight, X, Image as ImageIcon,
  Save
} from "lucide-react";

export default function KegiatanPage() {
  const [viewAll, setViewAll] = useState(false);
  const [timeframe, setTimeframe] = useState<'Bulanan' | 'Kuartal'>('Bulanan');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = [
    { label: "TOTAL KEGIATAN", value: "128", detail: "+12% bulan ini", icon: <Activity className="text-[#B47B44]" size={16} /> },
    { label: "RATA-RATA KEHADIRAN", value: "242", detail: "Per sesi", icon: <Users className="text-[#B47B44]" size={16} /> },
    { label: "EFISIENSI ANGGARAN", value: "94.2%", detail: "Sesuai target", icon: <BarChart3 className="text-[#B47B44]" size={16} />, hasChart: true },
  ];

  const daftarKegiatan = [
    { title: "Pengajian Bulanan: Tazkiyatun Nafs", date: "SAB, 14 OKT • 19:30", location: "Ruang Utama Masjid", image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=400", tag: "RELIGIUS" },
    { title: "Bakti Sosial: Sembako Murah Rakyat", date: "MIN, 15 OKT • 08:00", location: "Halaman Gerbang 2", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400", tag: "SOSIAL" },
    { title: "Kursus Bahasa Arab Dasar", date: "SEN, 16 OKT • 16:00", location: "Ruang Kelas A-3", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=400", tag: "EDUKASI" },
    { title: "Santunan Anak Yatim & Dhuafa", date: "JUM, 20 OKT • 13:00", location: "Aula Serbaguna", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400", tag: "SOSIAL" },
    { title: "Workshop Digital Marketing Masjid", date: "SAB, 21 OKT • 09:00", location: "Lab Komputer", image: "https://images.unsplash.com/photo-1432888497205-40f295eb577d?q=80&w=400", tag: "EDUKASI" },
    { title: "Kajian Muslimah: Fiqih Wanita", date: "MIN, 22 OKT • 09:00", location: "Area Akhwat", image: "https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=400", tag: "RELIGIUS" },
    { title: "Pelatihan Pengurusan Jenazah", date: "SAB, 28 OKT • 10:00", location: "Ruang Pemulasaraan", image: "https://images.unsplash.com/photo-1532187891997-584ad793f167?q=80&w=400", tag: "RELIGIUS" },
    { title: "Donor Darah Rutin Triwulan", date: "MIN, 29 OKT • 08:00", location: "Halaman Parkir", image: "https://images.unsplash.com/photo-1615461066841-6116ecaabb04?q=80&w=400", tag: "SOSIAL" },
    { title: "Lomba Adzan Tingkat Remaja", date: "SAB, 04 NOV • 15:30", location: "Ruang Utama", image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=400", tag: "RELIGIUS" },
    { title: "Gerakan Masjid Bersih (GMB)", date: "MIN, 05 NOV • 07:00", location: "Area Kompleks Masjid", image: "https://images.unsplash.com/photo-1581578731522-7b7547964371?q=80&w=400", tag: "SOSIAL" },
  ];

  const performaData = {
    Bulanan: [
      { category: "Kegiatan Keagamaan", budget: "Rp 25.000.000", spent: "Rp 18.450.000", percentage: 74, status: "Aman", color: "bg-[#B47B44]" },
      { category: "Program Edukasi", budget: "Rp 15.000.000", spent: "Rp 14.800.000", percentage: 98, status: "Hampir Batas", color: "bg-orange-400" },
      { category: "Pemeliharaan & Ops", budget: "Rp 10.000.000", spent: "Rp 4.200.000", percentage: 42, status: "Aman", color: "bg-[#B47B44]" },
      { category: "Bantuan Sosial", budget: "Rp 30.000.000", spent: "Rp 32.500.000", percentage: 108, status: "Over Anggaran", color: "bg-red-500" },
    ],
    Kuartal: [
      { category: "Kegiatan Keagamaan", budget: "Rp 75.000.000", spent: "Rp 62.000.000", percentage: 82, status: "Aman", color: "bg-[#B47B44]" },
      { category: "Program Edukasi", budget: "Rp 45.000.000", spent: "Rp 38.000.000", percentage: 84, status: "Aman", color: "bg-[#B47B44]" },
      { category: "Pemeliharaan & Ops", budget: "Rp 30.000.000", spent: "Rp 12.000.000", percentage: 40, status: "Aman", color: "bg-[#B47B44]" },
      { category: "Bantuan Sosial", budget: "Rp 90.000.000", spent: "Rp 95.000.000", percentage: 105, status: "Over Anggaran", color: "bg-red-500" },
    ]
  };

  const displayKegiatan = viewAll ? daftarKegiatan : daftarKegiatan.slice(0, 3);

  return (
    <div className="flex min-h-screen bg-[#FBFBFB] relative overflow-hidden italic text-[#1E1E1E]">
      <div className="absolute top-[-10%] right-[-5%] w-150 h-150 bg-[#B47B44]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <Sidebar />

      <main className="flex-1 ml-64 p-8 max-w-7xl relative z-10">
        <Header />

        {/* Header Section */}
        <div className="flex justify-between items-start mb-10">
          <div className="max-w-xl">
            <span className="text-[10px] font-black text-[#B47B44] uppercase tracking-[0.3em] mb-3 block">Manajemen Kegiatan</span>
            <h1 className="text-4xl font-black mb-4 leading-tight">Kelola dengan Martabat & Kejelasan.</h1>
            <p className="text-xs text-gray-400 font-bold leading-relaxed uppercase tracking-wider">Pantau setiap acara jamaah, pertemuan komunitas, dan sesi pendidikan dengan pelacakan keuangan yang tepat.</p>
          </div>
          <div className="flex gap-4">
            {stats.map((s, i) => (
              <div key={i} className="bg-white p-5 rounded-[28px] border border-gray-100 shadow-sm min-w-40 relative overflow-hidden">
                <div className="flex justify-between items-start mb-3">
                  <div className="p-2 bg-gray-50 rounded-xl">{s.icon}</div>
                </div>
                <h4 className="text-2xl font-black mb-1">{s.value}</h4>
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Buat Kegiatan Baru */}
        {isModalOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl rounded-[50px] p-10 shadow-2xl relative animate-in zoom-in-95 duration-300">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-8 right-8 p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={20} className="text-gray-400" />
              </button>

              <div className="mb-8">
                <span className="text-[10px] font-black text-[#B47B44] uppercase tracking-[0.3em] mb-2 block">Entry Baru</span>
                <h2 className="text-3xl font-black italic">Tambah Kegiatan Baru</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Nama Kegiatan</label>
                  <input type="text" placeholder="misal: Kajian Akbar Akhir Tahun" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-xs font-bold focus:ring-2 focus:ring-[#B47B44]/20 outline-none" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Tanggal & Waktu</label>
                  <input type="datetime-local" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-xs font-bold outline-none" />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Kategori</label>
                  <select className="w-full bg-gray-50 border-none rounded-2xl p-4 text-xs font-bold outline-none">
                    <option>RELIGIUS</option>
                    <option>SOSIAL</option>
                    <option>EDUKASI</option>
                  </select>
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Lokasi</label>
                  <input type="text" placeholder="misal: Ruang Utama" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-xs font-bold outline-none" />
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Estimasi Anggaran (IDR)</label>
                  <input type="number" placeholder="Rp 0" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-xs font-bold outline-none" />
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-gray-50 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all">Batalkan</button>
                <button className="flex-2 py-4 bg-[#B47B44] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#B47B44]/20 hover:brightness-110 transition-all">
                  <Save size={16} /> Simpan Kegiatan
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bagian Kegiatan Mendatang */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black uppercase tracking-tight">Kegiatan Mendatang</h3>
            <button 
              onClick={() => setViewAll(!viewAll)}
              className="text-[10px] font-black text-[#B47B44] uppercase tracking-widest flex items-center gap-1 hover:underline"
            >
              {viewAll ? 'Tampilkan Sedikit' : 'Lihat Semua'} <ArrowUpRight size={14} />
            </button>
          </div>

          <div className={`grid ${viewAll ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-3'} gap-6 transition-all duration-500`}>
            {displayKegiatan.map((act, i) => (
              <div key={i} className="bg-white p-4 rounded-[35px] border border-gray-100 shadow-sm group hover:scale-[1.02] transition-all">
                <div className="relative h-40 w-full rounded-[25px] overflow-hidden mb-5">
                  <img src={act.image} alt={act.title} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[7px] font-black uppercase tracking-widest">{act.tag}</span>
                  </div>
                </div>
                <div className="px-2">
                  <div className="flex items-center gap-2 text-[8px] font-black text-[#B47B44] uppercase tracking-widest mb-2">
                    <Clock size={10} /> {act.date}
                  </div>
                  <h4 className="text-sm font-black mb-3 leading-snug h-10 line-clamp-2">{act.title}</h4>
                  <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                    <MapPin size={10} /> {act.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bagian Performa Keuangan */}
        <div className="bg-white p-10 rounded-[45px] border border-gray-100 shadow-sm mb-10">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-black mb-1">Performa Keuangan</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Alokasi anggaran vs. pengeluaran riil antar kategori.</p>
            </div>
            <div className="flex gap-2 bg-gray-50 p-1 rounded-xl">
              <button 
                onClick={() => setTimeframe('Bulanan')}
                className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${timeframe === 'Bulanan' ? 'bg-white shadow-sm text-[#1E1E1E]' : 'text-gray-400'}`}
              >
                Bulanan
              </button>
              <button 
                onClick={() => setTimeframe('Kuartal')}
                className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${timeframe === 'Kuartal' ? 'bg-white shadow-sm text-[#1E1E1E]' : 'text-gray-400'}`}
              >
                Kuartal
              </button>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-12 text-[9px] font-black text-gray-300 uppercase tracking-[0.2em] border-b border-gray-50 pb-4">
              <div className="col-span-3">Kategori</div>
              <div className="col-span-2">Anggaran Alokasi</div>
              <div className="col-span-2">Realisasi Selesai</div>
              <div className="col-span-3">Utilisasi</div>
              <div className="col-span-2 text-right">Status</div>
            </div>

            {performaData[timeframe].map((data, i) => (
              <div key={i} className="grid grid-cols-12 items-center group animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="col-span-3 text-xs font-black">{data.category}</div>
                <div className="col-span-2 text-xs font-bold text-gray-400">{data.budget}</div>
                <div className="col-span-2 text-xs font-black">{data.spent}</div>
                <div className="col-span-3 pr-8">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[8px] font-black text-gray-400">{data.percentage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
                    <div className={`h-full ${data.color} rounded-full transition-all duration-1000`} style={{ width: `${Math.min(data.percentage, 100)}%` }} />
                  </div>
                </div>
                <div className="col-span-2 text-right">
                  <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase ${
                    data.status === 'Aman' ? 'bg-green-50 text-green-600' : 
                    data.status === 'Hampir Batas' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                  }`}>{data.status}</span>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full mt-10 py-4 bg-[#1E1E1E] text-white rounded-[20px] text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-2 hover:bg-black transition-all"
          >
            <Plus size={16} /> Buat Kegiatan Baru
          </button>
        </div>
      </main>
    </div>
  );
}
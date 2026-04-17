"use client"; // Wajib karena Recharts butuh interaksi di browser
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', total: 1200000 },
  { name: 'Tue', total: 2100000 },
  { name: 'Wed', total: 800000 },
  { name: 'Thu', total: 1600000 },
  { name: 'Fri', total: 2500000 },
  { name: 'Sat', total: 1300000 },
  { name: 'Sun', total: 1900000 },
];

export default function SpendingChart() {
  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-[#1B2559]">Spending Statistics</h3>
        <select className="text-sm bg-gray-50 border-none rounded-lg p-2 focus:ring-0 cursor-pointer text-gray-500 font-medium">
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>
      
      <div className="h-62.5 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#94A3B8', fontSize: 12}}
              dy={10}
            />
            <YAxis hide />
            <Tooltip 
              cursor={{fill: '#F8FAFC'}}
              contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
            />
            <Bar 
              dataKey="total" 
              fill="#0066FF" 
              radius={[6, 6, 6, 6]} 
              barSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
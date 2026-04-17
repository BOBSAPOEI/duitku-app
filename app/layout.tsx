import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "DuitKu - Financial Dashboard",
  description: "Manage your money wisely",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex">
        {/* Ini Sidebar yang barusan kamu buat */}
        <Sidebar />
        
        {/* Area utama untuk konten dashboard */}
        <main className="flex-1 ml-64 min-h-screen bg-[#F4F7FE]">
          {children}
        </main>
      </body>
    </html>
  );
}
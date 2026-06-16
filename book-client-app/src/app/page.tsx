"use client";

import { useState } from "react";
import BookPage from "../components/Books/bookPage";
import BorrowsPage from "../components/Borrows/borrowsInfo";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"books" | "borrows">("books");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-12">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-indigo-950/30 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-24 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <div className="flex justify-center mb-8">
          <nav className="inline-flex p-1.5 bg-slate-900/80 border border-slate-800/85 rounded-2xl backdrop-blur-md shadow-2xl" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("books")}
              className={`flex items-center gap-2.5 px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer ${
                activeTab === "books"
                  ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.35)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              Daftar Buku
            </button>
            <button
              onClick={() => setActiveTab("borrows")}
              className={`flex items-center gap-2.5 px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer ${
                activeTab === "borrows"
                  ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.35)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0110.089 20M3 11.625C3 10.243 4.123 9 5.5 9H10.09c.342 0 .684.027 1.022.083a11.386 11.386 0 014.918 3.518A9.381 9.381 0 0015 12a9 9 0 00-6-2.292" />
              </svg>
              Peminjaman
            </button>
          </nav>
        </div>

        <div className="transition-opacity duration-300">
          {activeTab === "books" ? <BookPage /> : <BorrowsPage />}
        </div>
      </main>
    </div>
  );
}

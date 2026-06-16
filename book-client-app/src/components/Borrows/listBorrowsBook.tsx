"use client";

import React from "react";
import { Borrow } from "../../api/borrowsServices";
import { Book } from "../../api/bookService";

interface ListBorrowsBookProps {
  borrows: Borrow[];
  books: Book[];
  loading: boolean;
  onEdit: (borrow: Borrow) => void;
  onDelete: (id: string) => void;
  onToggleReturn: (borrow: Borrow) => void;
  searchQuery: string;
  onResetSearch: () => void;
  onRetry: () => void;
  error: string | null;
}

export default function ListBorrowsBook({
  borrows,
  books,
  loading,
  onEdit,
  onDelete,
  onToggleReturn,
  searchQuery,
  onResetSearch,
  onRetry,
  error,
}: ListBorrowsBookProps) {
  
  const getBookTitle = (bookId: string) => {
    const book = books.find((b) => b._id === bookId);
    return book ? book.title : `Buku tidak ditemukan (${bookId.substring(Math.max(0, bookId.length - 8))})`;
  };

  const getBookAuthor = (bookId: string) => {
    const book = books.find((b) => b._id === bookId);
    return book ? book.author : "";
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 animate-pulse">
            <div className="h-5 bg-slate-800 rounded-md w-3/4 mb-4"></div>
            <div className="h-4 bg-slate-800 rounded-md w-1/2 mb-6"></div>
            <div className="flex justify-between items-center mt-auto">
              <div className="h-8 bg-slate-800 rounded-md w-1/4"></div>
              <div className="h-8 bg-slate-800 rounded-md w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-950/20 border border-rose-900/50 rounded-2xl p-8 text-center max-w-xl mx-auto">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-rose-500 mx-auto mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
        <h4 className="text-lg font-semibold text-rose-200">Gagal Memuat Data Peminjaman</h4>
        <p className="text-slate-400 mt-2 text-sm">{error}</p>
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-rose-900/40 hover:bg-rose-900/60 border border-rose-800 hover:border-rose-700 text-rose-200 text-sm font-medium rounded-xl transition-all cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (borrows.length === 0) {
    return (
      <div className="bg-slate-900/20 border border-slate-800/80 rounded-2xl p-12 text-center max-w-xl mx-auto">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-slate-500 mx-auto mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0110.089 20M3 11.625C3 10.243 4.123 9 5.5 9H10.09c.342 0 .684.027 1.022.083a11.386 11.386 0 014.918 3.518A9.381 9.381 0 0015 12a9 9 0 00-6-2.292" />
        </svg>
        <h4 className="text-lg font-semibold text-slate-300">Tidak ada peminjaman ditemukan</h4>
        <p className="text-slate-500 mt-2 text-sm">
          {searchQuery ? "Coba kata kunci pencarian yang berbeda." : "Mulai dengan mencatat peminjaman buku baru."}
        </p>
        {searchQuery && (
          <button
            onClick={onResetSearch}
            className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-xl transition-all cursor-pointer"
          >
            Reset Pencarian
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {borrows.map((borrow) => {
        const title = getBookTitle(borrow.id_book);
        const author = getBookAuthor(borrow.id_book);
        
        return (
          <article
            key={borrow._id}
            className={`group relative bg-slate-900/40 hover:bg-slate-900/70 border ${
              borrow.is_return 
                ? "border-slate-800/80 hover:border-emerald-500/30" 
                : "border-slate-800/80 hover:border-amber-500/30"
            } rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between hover:shadow-lg backdrop-blur-sm`}
          >
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <span className="text-[11px] text-slate-500 font-mono">
                  ID: {borrow._id.substring(Math.max(0, borrow._id.length - 8))}
                </span>
                <span
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg border ${
                    borrow.is_return
                      ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/30"
                      : "bg-amber-950/40 text-amber-400 border-amber-900/30 animate-pulse"
                  }`}
                >
                  {borrow.is_return ? "Dikembalikan" : "Dipinjam"}
                </span>
              </div>

              <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
                {borrow.nama_peminjaman}
              </h4>
              <p className="text-slate-400 text-xs mt-1">
                Peminjam
              </p>

              <div className="mt-4 p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/60">
                <p className="text-slate-200 text-sm font-semibold line-clamp-1">
                  {title}
                </p>
                {author && (
                  <p className="text-slate-500 text-xs mt-0.5">
                    oleh {author}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 mt-4 text-slate-400 text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
                </svg>
                <span>Dipinjam: {formatDate(borrow.tanggal_pinjam)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 mt-6">
              {!borrow.is_return ? (
                <button
                  onClick={() => onToggleReturn(borrow)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-900/50 hover:border-emerald-800 rounded-lg text-emerald-400 text-xs font-semibold transition-all cursor-pointer"
                  title="Tandai sebagai dikembalikan"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Kembalikan Buku
                </button>
              ) : (
                <button
                  onClick={() => onToggleReturn(borrow)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/40 hover:bg-slate-800 border border-slate-700/60 rounded-lg text-slate-400 hover:text-slate-300 text-xs font-medium transition-all cursor-pointer"
                  title="Tandai sebagai belum dikembalikan"
                >
                  Batal Kembali
                </button>
              )}
              
              <div className="flex gap-2 ml-auto">
                <button
                  onClick={() => onEdit(borrow)}
                  className="p-2 bg-slate-800/50 hover:bg-indigo-900/30 border border-slate-800 hover:border-indigo-800 rounded-lg text-slate-400 hover:text-indigo-400 transition-all cursor-pointer"
                  title="Edit Peminjaman"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                  </svg>
                </button>
                <button
                  onClick={() => onDelete(borrow._id)}
                  className="p-2 bg-slate-800/50 hover:bg-rose-900/30 border border-slate-800 hover:border-rose-800 rounded-lg text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
                  title="Hapus Catatan"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

"use client";

import React from "react";
import { Book } from "../../api/bookService";

interface ListBookCollectionProps {
  books: Book[];
  loading: boolean;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
  searchQuery: string;
  onResetSearch: () => void;
  onRetry: () => void;
  error: string | null;
}

export default function ListBookCollection({
  books,
  loading,
  onEdit,
  onDelete,
  searchQuery,
  onResetSearch,
  onRetry,
  error,
}: ListBookCollectionProps) {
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
        <h4 className="text-lg font-semibold text-rose-200">Gagal Memuat Data</h4>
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

  if (books.length === 0) {
    return (
      <div className="bg-slate-900/20 border border-slate-800/80 rounded-2xl p-12 text-center max-w-xl mx-auto">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-slate-500 mx-auto mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
        <h4 className="text-lg font-semibold text-slate-300">Tidak ada buku ditemukan</h4>
        <p className="text-slate-500 mt-2 text-sm">
          {searchQuery ? "Coba kata kunci pencarian yang berbeda." : "Mulai dengan menambahkan beberapa buku ke perpustakaan."}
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
      {books.map((book) => (
        <article
          key={book._id}
          className="group relative bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800/80 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_4px_30px_rgba(79,70,229,0.1)] backdrop-blur-sm"
        >
          <div>
            <div className="flex justify-between items-start gap-4 mb-4">
              <span className="px-2.5 py-1 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg">
                {book.tahun_terbit}
              </span>
              <span
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${
                  (book.stok || 0) === 0
                    ? "bg-rose-950/40 text-rose-400 border border-rose-900/30"
                    : (book.stok || 0) < 5
                    ? "bg-amber-950/40 text-amber-400 border border-amber-900/30"
                    : "bg-emerald-950/40 text-emerald-400 border border-emerald-900/30"
                }`}
              >
                Stok: {book.stok}
              </span>
            </div>

            <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
              {book.title}
            </h4>
            <p className="text-slate-400 text-sm mt-1 mb-6">
              oleh <span className="text-slate-300 font-medium">{book.author}</span>
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 mt-auto">
            <span className="text-[11px] text-slate-500">
              ID: {book._id.substring(Math.max(0, book._id.length - 8))}
            </span>
            
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(book)}
                className="p-2 bg-slate-800/50 hover:bg-indigo-900/30 border border-slate-800 hover:border-indigo-800 rounded-lg text-slate-400 hover:text-indigo-400 transition-all cursor-pointer"
                title="Edit Buku"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(book._id)}
                className="p-2 bg-slate-800/50 hover:bg-rose-900/30 border border-slate-800 hover:border-rose-800 rounded-lg text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
                title="Hapus Buku"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Book, BookInput, createBook, updateBook } from "../../api/bookService";

interface AddBookProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  bookToEdit?: Book | null;
}

export default function AddBook({
  isOpen,
  onClose,
  onSuccess,
  onError,
  bookToEdit,
}: AddBookProps) {
  const [title, setTitle] = useState<string>(bookToEdit ? bookToEdit.title : "");
  const [author, setAuthor] = useState<string>(bookToEdit ? bookToEdit.author : "");
  const [tahunTerbit, setTahunTerbit] = useState<number>(
    bookToEdit ? bookToEdit.tahun_terbit : new Date().getFullYear()
  );
  const [stok, setStok] = useState<number>(bookToEdit ? bookToEdit.stok : 1);
  const [loading, setLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim() || !tahunTerbit || stok === undefined) {
      onError("Semua field wajib diisi");
      return;
    }

    setLoading(true);
    const payload: BookInput = {
      title: title.trim(),
      author: author.trim(),
      tahun_terbit: Number(tahunTerbit),
      stok: Number(stok),
    };

    try {
      if (bookToEdit) {
        const response = await updateBook(bookToEdit._id, payload);
        if (response.success) {
          onSuccess("Buku berhasil diperbarui!");
          onClose();
        } else {
          onError(response.message || "Gagal memperbarui buku.");
        }
      } else {
        const response = await createBook(payload);
        if (response.success) {
          onSuccess("Buku berhasil ditambahkan!");
          onClose();
        } else {
          onError(response.message || "Gagal menambahkan buku.");
        }
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Terjadi kesalahan koneksi backend.";
      onError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-4 transition-all">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          aria-label="Tutup"
          title="Tutup"
          className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 className="text-xl font-bold text-white mb-6">
          {bookToEdit ? "Edit Informasi Buku" : "Tambah Buku Baru"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="book-title" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Judul Buku
            </label>
            <input
              id="book-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Pemrograman Web Lanjut"
              className="block w-full px-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none transition-all text-sm"
            />
          </div>

          <div>
            <label htmlFor="book-author" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Penulis / Author
            </label>
            <input
              id="book-author"
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Contoh: John Doe"
              className="block w-full px-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none transition-all text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="book-year" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Tahun Terbit
              </label>
              <input
                id="book-year"
                type="number"
                required
                value={tahunTerbit}
                onChange={(e) => setTahunTerbit(Number(e.target.value))}
                min={1000}
                max={new Date().getFullYear() + 2}
                placeholder="Contoh: 2026"
                className="block w-full px-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none transition-all text-sm"
              />
            </div>

            <div>
              <label htmlFor="book-stock" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Stok Buku
              </label>
              <input
                id="book-stock"
                type="number"
                required
                value={stok}
                onChange={(e) => setStok(Number(e.target.value))}
                min={0}
                placeholder="Contoh: 10"
                className="block w-full px-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-800/80 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-slate-800 hover:bg-slate-800 text-slate-300 font-medium rounded-xl transition-all cursor-pointer text-sm text-center"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all cursor-pointer text-sm text-center shadow-[0_0_15px_rgba(79,70,229,0.2)]"
            >
              {loading ? "Menyimpan..." : bookToEdit ? "Perbarui" : "Simpan Buku"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

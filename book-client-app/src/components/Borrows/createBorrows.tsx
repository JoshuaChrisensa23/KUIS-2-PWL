"use client";

import React, { useState } from "react";
import { Borrow, BorrowInput, createBorrow, updateBorrow } from "../../api/borrowsServices";
import { Book } from "../../api/bookService";

interface CreateBorrowsProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  borrowToEdit?: Borrow | null;
  books: Book[];
}

export default function CreateBorrows({
  isOpen,
  onClose,
  onSuccess,
  onError,
  borrowToEdit,
  books,
}: CreateBorrowsProps) {
  
  // Format ISO Date for input[type="date"]
  const formatDateForInput = (dateString?: string) => {
    if (!dateString) return new Date().toISOString().split("T")[0];
    try {
      const date = new Date(dateString);
      return date.toISOString().split("T")[0];
    } catch {
      return new Date().toISOString().split("T")[0];
    }
  };

  const [namaPeminjaman, setNamaPeminjaman] = useState<string>(
    borrowToEdit ? borrowToEdit.nama_peminjaman : ""
  );
  const [bookId, setBookId] = useState<string>(
    borrowToEdit ? borrowToEdit.id_book : (books.length > 0 ? books[0]._id : "")
  );
  const [tanggalPinjam, setTanggalPinjam] = useState<string>(
    formatDateForInput(borrowToEdit?.tanggal_pinjam)
  );
  const [isReturn, setIsReturn] = useState<boolean>(
    borrowToEdit ? borrowToEdit.is_return : false
  );
  const [loading, setLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!namaPeminjaman.trim() || !bookId || !tanggalPinjam) {
      onError("Semua field wajib diisi");
      return;
    }

    setLoading(true);
    const payload: BorrowInput = {
      nama_peminjaman: namaPeminjaman.trim(),
      id_book: bookId,
      tanggal_pinjam: new Date(tanggalPinjam).toISOString(),
      is_return: isReturn,
    };

    try {
      if (borrowToEdit) {
        const response = await updateBorrow(borrowToEdit._id, payload);
        if (response.success) {
          onSuccess("Catatan peminjaman berhasil diperbarui!");
          onClose();
        } else {
          onError(response.message || "Gagal memperbarui catatan peminjaman.");
        }
      } else {
        const response = await createBorrow(payload);
        if (response.success) {
          onSuccess("Peminjaman buku berhasil ditambahkan!");
          onClose();
        } else {
          onError(response.message || "Gagal menambahkan peminjaman.");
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
          {borrowToEdit ? "Edit Catatan Peminjaman" : "Catat Peminjaman Buku"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="borrower-name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Nama Peminjam
            </label>
            <input
              id="borrower-name"
              type="text"
              required
              value={namaPeminjaman}
              onChange={(e) => setNamaPeminjaman(e.target.value)}
              placeholder="Contoh: Rian Adrian"
              className="block w-full px-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none transition-all text-sm"
            />
          </div>

          <div>
            <label htmlFor="borrow-book" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Pilih Buku
            </label>
            <select
              id="borrow-book"
              required
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
              className="block w-full px-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none transition-all text-sm cursor-pointer"
            >
              <option value="" disabled>Pilih Buku...</option>
              {books.map((book) => (
                <option key={book._id} value={book._id} disabled={book.stok <= 0 && (!borrowToEdit || borrowToEdit.id_book !== book._id)}>
                  {book.title} (Stok: {book.stok})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="borrow-date" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Tanggal Pinjam
            </label>
            <input
              id="borrow-date"
              type="date"
              required
              value={tanggalPinjam}
              onChange={(e) => setTanggalPinjam(e.target.value)}
              className="block w-full px-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl text-slate-100 focus:outline-none transition-all text-sm"
            />
          </div>

          {borrowToEdit && (
            <div className="flex items-center gap-3 py-2 bg-slate-950/45 px-4 rounded-xl border border-slate-800/60">
              <input
                id="borrow-status"
                type="checkbox"
                checked={isReturn}
                onChange={(e) => setIsReturn(e.target.checked)}
                className="w-4 h-4 text-indigo-600 border-slate-800 rounded focus:ring-indigo-500 bg-slate-900 cursor-pointer"
              />
              <label htmlFor="borrow-status" className="text-sm font-medium text-slate-300 cursor-pointer select-none">
                Sudah Dikembalikan
              </label>
            </div>
          )}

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
              {loading ? "Menyimpan..." : borrowToEdit ? "Perbarui" : "Simpan Peminjaman"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

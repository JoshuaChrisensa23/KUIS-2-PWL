"use client";

import { useEffect, useState, useCallback } from "react";
import { Book, getAllBooks, deleteBook } from "../../api/bookService";
import AddBook from "./addBook";
import ListBookCollection from "./listBookCollection";

export default function BookPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search and Sort states
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [order, setOrder] = useState<"ASC" | "DESC">("DESC");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Toast notification state
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAllBooks({
        search: searchQuery || undefined,
        sort_by: sortBy || undefined,
        order: order,
      });

      if (response.success) {
        setBooks(response.data || []);
      } else {
        setError(response.message || "Gagal mengambil data buku.");
        showToast(response.message || "Gagal mengambil data buku.", "error");
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Terjadi kesalahan koneksi.";
      setError(errMsg);
      showToast(errMsg, "error");
    } finally {
      setLoading(false);
    }
  }, [searchQuery, sortBy, order]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchBooks();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [fetchBooks]);

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus buku ini?")) return;

    try {
      const response = await deleteBook(id);
      if (response.success) {
        showToast("Buku berhasil dihapus!", "success");
        fetchBooks();
      } else {
        showToast(response.message || "Gagal menghapus buku.", "error");
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Terjadi kesalahan.";
      showToast(errMsg, "error");
    }
  };

  const openAddModal = () => {
    setSelectedBook(null);
    setIsModalOpen(true);
  };

  const openEditModal = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800/80 pb-8 mb-8">
        <div>
          {/* <div className="flex items-center gap-3 mb-1">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              Book-Borrows API Connected
            </span>
          </div> */}
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
            Book-Borrows Client App 
          </h1>
          <p className="text-slate-400 mt-2 text-sm max-w-xl">
            Kelola inventarisasi perpustakaan digital secara dinamis dengan integrasi backend Mongoose & MongoDB.
          </p>
        </div>
        
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Tambah Buku Baru
        </button>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900/60 border border-slate-800/85 rounded-2xl p-6 backdrop-blur-md">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Judul Buku</p>
          <h3 className="text-3xl font-bold mt-2 text-white">{books.length}</h3>
        </div>
        <div className="bg-slate-900/60 border border-slate-800/85 rounded-2xl p-6 backdrop-blur-md">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Stok</p>
          <h3 className="text-3xl font-bold mt-2 text-indigo-400">
            {books.reduce((sum, b) => sum + (b.stok || 0), 0)}
          </h3>
        </div>
        <div className="bg-slate-900/60 border border-slate-800/85 rounded-2xl p-6 backdrop-blur-md">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Tahun Terbit Rata-rata</p>
          <h3 className="text-3xl font-bold mt-2 text-emerald-400">
            {books.length > 0 
              ? Math.round(books.reduce((sum, b) => sum + b.tahun_terbit, 0) / books.length) 
              : "-"}
          </h3>
        </div>
      </section>

      <section className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-4 mb-8 backdrop-blur-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Cari berdasarkan judul atau penulis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari buku"
            title="Cari buku"
            className="block w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none transition-all text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Urutkan Berdasarkan"
              title="Urutkan Berdasarkan"
              className="bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none transition-all"
            >
              <option value="createdAt">Tanggal Input</option>
              <option value="title">Judul</option>
              <option value="author">Penulis</option>
              <option value="tahun_terbit">Tahun Terbit</option>
              <option value="stok">Stok</option>
            </select>
          </div>

          <button
            onClick={() => setOrder(order === "ASC" ? "DESC" : "ASC")}
            title={order === "ASC" ? "Urutkan Menurun" : "Urutkan Menaik"}
            className="p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            {order === "ASC" ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h9.75m4.5-4.5v12m0 0l-3.75-3.75M17.25 21L21 17.25" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h5.25m11.25-9v12m0 0l3.75-3.75M19.5 16.5L15.75 20.25" />
              </svg>
            )}
          </button>

          <button
            onClick={fetchBooks}
            title="Refresh Data"
            className="p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
          </button>
        </div>
      </section>

      <ListBookCollection
        books={books}
        loading={loading}
        onEdit={openEditModal}
        onDelete={handleDelete}
        searchQuery={searchQuery}
        onResetSearch={() => setSearchQuery("")}
        onRetry={fetchBooks}
        error={error}
      />

      {isModalOpen && (
        <AddBook
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedBook(null);
          }}
          onSuccess={(msg) => {
            showToast(msg, "success");
            fetchBooks();
          }}
          onError={(msg) => {
            showToast(msg, "error");
          }}
          bookToEdit={selectedBook}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 max-w-sm w-full bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 flex items-center gap-3 z-50 animate-slide-in">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-200">{toast.message}</p>
          </div>
          <button
            onClick={() => setToast(null)}
            aria-label="Tutup"
            title="Tutup"
            className="text-slate-500 hover:text-slate-300 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

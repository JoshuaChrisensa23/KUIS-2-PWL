import { RequestAPI } from "../hooks/Request-api";

export interface Borrow {
  _id: string;
  id_book: string;
  nama_peminjaman: string;
  tanggal_pinjam: string;
  is_return: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface BorrowInput {
  id_book: string;
  nama_peminjaman: string;
  tanggal_pinjam: string;
  is_return?: boolean;
}

const API_URL_BORROWS = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/api/borrows`;

export const getAllBorrows = async (params?: {
  search?: string;
  sort_by?: string;
  order?: "ASC" | "DESC";
}) => {
  const queryParams = new URLSearchParams();
  if (params?.search) queryParams.append("search", params.search);
  if (params?.sort_by) queryParams.append("sort_by", params.sort_by);
  if (params?.order) queryParams.append("order", params.order);

  const queryString = queryParams.toString();
  const url = queryString ? `${API_URL_BORROWS}?${queryString}` : API_URL_BORROWS;

  return RequestAPI<Borrow[]>("GET", url);
};

export const getBorrowById = async (id: string) => {
  return RequestAPI<Borrow>("GET", `${API_URL_BORROWS}/${id}`);
};

export const createBorrow = async (data: BorrowInput) => {
  return RequestAPI<Borrow>("POST", API_URL_BORROWS, { "Content-Type": "application/json" }, data);
};

export const updateBorrow = async (id: string, data: Partial<BorrowInput>) => {
  return RequestAPI<Borrow>("PUT", `${API_URL_BORROWS}/${id}`, { "Content-Type": "application/json" }, data);
};

export const deleteBorrow = async (id: string) => {
  return RequestAPI<null>("DELETE", `${API_URL_BORROWS}/${id}`);
};

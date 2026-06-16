import { RequestAPI } from "../hooks/Request-api";

export interface Book {
  _id: string;
  title: string;
  author: string;
  tahun_terbit: number;
  stok: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface BookInput {
  title: string;
  author: string;
  tahun_terbit: number;
  stok: number;
}

const API_URL_BOOKS = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"}/api/books`;

export const getAllBooks = async (params?: {
  search?: string;
  sort_by?: string;
  order?: "ASC" | "DESC";
}) => {
  const queryParams = new URLSearchParams();
  if (params?.search) queryParams.append("search", params.search);
  if (params?.sort_by) queryParams.append("sort_by", params.sort_by);
  if (params?.order) queryParams.append("order", params.order);

  const queryString = queryParams.toString();
  const url = queryString ? `${API_URL_BOOKS}?${queryString}` : API_URL_BOOKS;

  return RequestAPI<Book[]>("GET", url);
};

export const getBookById = async (id: string) => {
  return RequestAPI<Book>("GET", `${API_URL_BOOKS}/${id}`);
};

export const createBook = async (data: BookInput) => {
  return RequestAPI<Book>("POST", API_URL_BOOKS, { "Content-Type": "application/json" }, data);
};

export const updateBook = async (id: string, data: Partial<BookInput>) => {
  return RequestAPI<Book>("PUT", `${API_URL_BOOKS}/${id}`, { "Content-Type": "application/json" }, data);
};

export const deleteBook = async (id: string) => {
  return RequestAPI<null>("DELETE", `${API_URL_BOOKS}/${id}`);
};

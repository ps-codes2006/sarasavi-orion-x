import api from "./api";

export const getBooks = () => api.get("/books");

export const addBook = (data) => api.post("/books", data);

export const deleteBook = (id) => api.delete(`/books/${id}`);

export const searchBooks = (key) =>
  api.get(`/books/search?key=${key}`);
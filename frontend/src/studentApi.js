import api from "./api";

export const getStudents = () => api.get("/students");

export const addStudent = (data) => api.post("/students", data);

export const deleteStudent = (id) => api.delete(`/students/${id}`);

export const searchStudents = (key) =>
  api.get(`/students/search?key=${key}`);
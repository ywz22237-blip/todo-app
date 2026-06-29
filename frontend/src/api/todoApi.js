import axios from "axios";

// 백엔드 API 기본 주소 (.env의 VITE_API_URL 사용, 없으면 기본값)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

// axios 인스턴스 — baseURL을 미리 설정해두면 각 요청이 간결해짐
const api = axios.create({
  baseURL: API_URL,
});

// 전체 할 일 조회 (READ)
export const getTodos = async () => {
  const res = await api.get("/todos");
  return res.data;
};

// 할 일 등록 (CREATE)
export const createTodo = async (title) => {
  const res = await api.post("/todos", { title });
  return res.data;
};

// 할 일 수정 (UPDATE) — 완료 토글, 내용 수정 모두 사용
export const updateTodo = async (id, data) => {
  const res = await api.put(`/todos/${id}`, data);
  return res.data;
};

// 할 일 삭제 (DELETE)
export const deleteTodo = async (id) => {
  const res = await api.delete(`/todos/${id}`);
  return res.data;
};

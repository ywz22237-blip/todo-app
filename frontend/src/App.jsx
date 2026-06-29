import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./api/todoApi.js";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]); // 할 일 목록 상태
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 화면이 처음 뜰 때 목록을 한 번 불러옴
  useEffect(() => {
    loadTodos();
  }, []);

  // 목록 조회
  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await getTodos();
      setTodos(data);
      setError("");
    } catch (err) {
      setError("목록을 불러오지 못했습니다. 서버가 켜져 있는지 확인하세요.");
    } finally {
      setLoading(false);
    }
  };

  // 등록
  const handleAdd = async (title) => {
    try {
      const newTodo = await createTodo(title);
      setTodos((prev) => [newTodo, ...prev]); // 새 항목을 맨 앞에 추가
    } catch (err) {
      setError("등록에 실패했습니다.");
    }
  };

  // 완료 토글 / 내용 수정 (둘 다 updateTodo 사용)
  const handleUpdate = async (id, data) => {
    try {
      const updated = await updateTodo(id, data);
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError("수정에 실패했습니다.");
    }
  };

  // 완료 여부 토글 (handleUpdate 재사용)
  const handleToggle = (id, completed) => {
    handleUpdate(id, { completed });
  };

  // 삭제
  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError("삭제에 실패했습니다.");
    }
  };

  // 완료 개수 계산
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">📝 나의 할 일</h1>

        <TodoForm onAdd={handleAdd} />

        {/* 진행 현황 */}
        <p className="status">
          전체 {todos.length}개 · 완료 {completedCount}개
        </p>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="loading">불러오는 중...</p>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";

// 할 일 입력 컴포넌트
// onAdd: 부모(App)에서 내려주는 등록 함수
function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // 폼 기본 새로고침 동작 방지

    const trimmed = title.trim();
    if (trimmed === "") return; // 빈 값은 무시

    onAdd(trimmed); // 부모에게 등록 요청
    setTitle("");   // 입력창 비우기
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="할 일을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" className="btn btn-add">
        추가
      </button>
    </form>
  );
}

export default TodoForm;

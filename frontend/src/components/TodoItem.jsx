import { useState } from "react";

// 개별 할 일 항목 컴포넌트
// todo: { _id, title, completed }
// onToggle: 완료 여부 토글, onUpdate: 내용 수정, onDelete: 삭제
function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  // 수정 저장
  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed === "") return;
    onUpdate(todo._id, { title: trimmed });
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      {/* 완료 체크박스 */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo._id, !todo.completed)}
      />

      {/* 수정 모드일 때는 입력창, 아니면 텍스트 */}
      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          autoFocus
        />
      ) : (
        <span className="todo-title">{todo.title}</span>
      )}

      {/* 버튼 영역 */}
      <div className="todo-actions">
        {isEditing ? (
          <button className="btn btn-save" onClick={handleSave}>
            저장
          </button>
        ) : (
          <button className="btn btn-edit" onClick={() => setIsEditing(true)}>
            수정
          </button>
        )}
        <button className="btn btn-delete" onClick={() => onDelete(todo._id)}>
          삭제
        </button>
      </div>
    </li>
  );
}

export default TodoItem;

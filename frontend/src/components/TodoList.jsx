import TodoItem from "./TodoItem.jsx";

// 할 일 목록 컴포넌트 — 항목들을 받아 TodoItem으로 렌더링
function TodoList({ todos, onToggle, onUpdate, onDelete }) {
  // 목록이 비었을 때 안내 메시지
  if (todos.length === 0) {
    return <p className="empty-message">등록된 할 일이 없습니다.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;

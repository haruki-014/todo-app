import React from 'react';
import './style.css';
import type { Todo } from '../../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onMoveToFinished: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onMoveToFinished }) => {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
        {todo.text}
      </span>
      <button
        onClick={() => onMoveToFinished(todo.id)}
        className="move-btn"
        title="達成済みに移動"
      >
        完了
      </button>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-btn"
      >
        削除
      </button>
    </div>
  );
};

export default TodoItem; 
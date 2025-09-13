import React from 'react';
import type { Todo } from '../../types/todo';
import './style.css';

interface FinishTodoListProps {
  finishedTodos: Todo[];
  onRestore: (id: number) => void;
  onDelete: (id: number) => void;
}

const FinishTodoList: React.FC<FinishTodoListProps> = ({ finishedTodos, onRestore, onDelete }) => {
  if (finishedTodos.length === 0) {
    return (
      <div className="finish-todo-list-container">
        <h1 className="finish-todo-list-title">達成済みTODO一覧</h1>
        <div className="empty-finished-state">
          <p>達成済みのTODOはありません。</p>
        </div>
      </div>
    );
  }

  return (
    <div className="finish-todo-list-container">
      <h1 className="finish-todo-list-title">
        達成済みTODO一覧 ({finishedTodos.length}件)
      </h1>
      <div className="finished-todo-items">
        {finishedTodos.map((todo) => (
          <div key={todo.id} className="finished-todo-item">
            <span className="finished-todo-text completed">
              {todo.text}
            </span>
            <div className="finished-todo-actions">
              <button
                onClick={() => onRestore(todo.id)}
                className="restore-btn"
                title="未完了に戻す"
              >
                戻す
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="delete-btn"
                title="完全に削除"
              >
                削除
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinishTodoList; 
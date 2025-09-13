import React, { useState } from 'react';
import './style.css';

interface TodoFormProps {
  onAdd: (text: string) => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <h3>新しいTODOを追加</h3>
      <div className="form-input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="TODOを入力してください"
          className="todo-input"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="add-btn"
        >
          追加
        </button>
      </div>
    </form>
  );
};

export default TodoForm; 
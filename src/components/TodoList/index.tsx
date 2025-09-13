import React from 'react';

import TodoItem from '../TodoItem';
import type { Todo } from '../../types/todo';
import { EmptyTodo } from '../../sentences/TodoListSentence';
import './style.css';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onMoveToFinished: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onMoveToFinished }) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>{EmptyTodo.text}</p>
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      <h3 className="todo-list-title">
        TODO一覧 ({todos.length}件)
      </h3>
      <div className="todo-items">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onMoveToFinished={onMoveToFinished}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList; 
import './App.css'
import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import FinishTodo from './components/FinishTodo'
import FinishTodoList from './components/FinishTodoList'
import HamburgerMenu from './components/HamburgerMenu'
import type { Todo } from './types/todo'

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [finishedTodos, setFinishedTodos] = useState<Todo[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'finishTodoList'>('main');
  const [isLoaded, setIsLoaded] = useState(false); 

  // 初回読み込み
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    const savedFinishedTodos = localStorage.getItem('finishedTodos');

    console.log("ロード時: todos =", savedTodos, "finishedTodos =", savedFinishedTodos);

    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (e) {
        console.error("todos の読み込み失敗:", e);
      }
    }

    if (savedFinishedTodos) {
      try {
        setFinishedTodos(JSON.parse(savedFinishedTodos));
      } catch (e) {
        console.error("finishedTodos の読み込み失敗:", e);
      }
    }

    // 読み込み完了
    setIsLoaded(true);
  }, []);

  // todosが変化したら保存（初期ロード後のみ）
  useEffect(() => {
    if (isLoaded) {
      console.log("保存中: todos =", todos);
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  // finishedTodosが変化したら保存（初期ロード後のみ）
  useEffect(() => {
    if (isLoaded) {
      console.log("保存中: finishedTodos =", finishedTodos);
      localStorage.setItem('finishedTodos', JSON.stringify(finishedTodos));
    }
  }, [finishedTodos, isLoaded]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false
    };
    console.log("追加:", newTodo);
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const moveToFinished = (id: number) => {
    const todoToMove = todos.find(todo => todo.id === id);
    if (todoToMove) {
      const finishedTodo = { ...todoToMove, completed: true };
      console.log("完了へ移動:", finishedTodo);
      setFinishedTodos([...finishedTodos, finishedTodo]);
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  const restoreTodo = (id: number) => {
    const todoToRestore = finishedTodos.find(todo => todo.id === id);
    if (todoToRestore) {
      const restoredTodo = { ...todoToRestore, completed: false };
      console.log("復元:", restoredTodo);
      setTodos([...todos, restoredTodo]);
      setFinishedTodos(finishedTodos.filter(todo => todo.id !== id));
    }
  };

  const deleteFinishedTodo = (id: number) => {
    setFinishedTodos(finishedTodos.filter(todo => todo.id !== id));
  };

  const switchToFinishTodoList = () => {
    console.log('達成済みTODO一覧に切り替え');
    setCurrentView('finishTodoList');
    setIsMenuOpen(false);
  };

  const switchToMain = () => {
    console.log('メイン画面に切り替え');
    setCurrentView('main');
    setIsMenuOpen(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="hamburger-menu">
          <HamburgerMenu
            onToggle={() => setIsMenuOpen(!isMenuOpen)}
          />
        </div>
        <h1>TodoAPP</h1>
      </header>

      <div className="main-layout">
        <div className={`left-section ${isMenuOpen ? 'menu-open' : ''}`}>
          <div className="menu-header">
            <button 
              className="close-menu"
              onClick={() => setIsMenuOpen(false)}
              aria-label="メニューを閉じる"
            >
              ×
            </button>
          </div>
          <div className="menu-content">
            <h3>メニュー</h3>
            <div className="menu-links">
              <button 
                className="menu-link"
                onClick={switchToMain}
              >
                メイン画面
              </button>
              <button 
                className="menu-link"
                onClick={switchToFinishTodoList}
              >
                達成済みTODO一覧
              </button>
            </div>
          </div>
        </div>
        
        <div className="center-section">
          {currentView === 'main' ? (
            <>
              <TodoForm onAdd={addTodo} />
              <TodoList 
                todos={todos} 
                onToggle={toggleTodo} 
                onDelete={deleteTodo} 
                onMoveToFinished={moveToFinished}
              />
              <div className="tablet-finish-todo">
                <FinishTodo
                  finishedTodos={finishedTodos}
                  onRestore={restoreTodo}
                  onDelete={deleteFinishedTodo}
                />
              </div>
            </>
          ) : (
            <FinishTodoList
              finishedTodos={finishedTodos}
              onRestore={restoreTodo}
              onDelete={deleteFinishedTodo}
            />
          )}
        </div>
        
        <div className="right-section">
          <FinishTodo
            finishedTodos={finishedTodos}
            onRestore={restoreTodo}
            onDelete={deleteFinishedTodo}
          />
        </div>
      </div>
    </div>
  )
}

export default App

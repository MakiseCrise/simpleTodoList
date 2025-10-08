import { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import { saveTodos, loadTodos } from './utils/storage/init';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => loadTodos());
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, { text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  const toggleTodo = (index) => {
    console.log('toggle')
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    console.log('delete')
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="App w-screen h-screen bg-white flex flex-col justify-start items-center">
      <div className="d-flex w-screen h-32">
        <h1 className="text-center text-5xl">Todo List</h1>
      </div>
      <div className="d-flex gap-5 mt-8 mb-8">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="ENTER YOUR TODO"
          onKeyDown={(e) => {
            if (e.key === 'Enter') addTodo();
          }}
        />
        <button onClick={addTodo}>Add Todo</button>
      </div>
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
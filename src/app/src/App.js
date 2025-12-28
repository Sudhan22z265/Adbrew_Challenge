import './App.css';
import { useState, useEffect } from 'react';
import { getTodos, createTodo } from './api';

export function App() {
  const [todos, setTodos] = useState([]);
  const [todoInput, setTodoInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    setLoading(true);
    setError('');
    const result = await getTodos();

    if (result.success) {
      setTodos(result.data);
    } else {
      setError('Failed to load todos: ' + result.error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleInputChange = (e) => {
    setTodoInput(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!todoInput.trim()) {
      setError('Please enter a TODO description');
      return;
    }

    setError('');
    setLoading(true);

    const result = await createTodo(todoInput);

    if (result.success) {
      setTodoInput('');
      await fetchTodos();
    } else {
      setError('Failed to create todo: ' + result.error);
    }

    setLoading(false);
  };

  return (
    <div className="App">
      <div>
        <h1>List of TODOs</h1>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && todos.length === 0 && <p>No todos yet. Create one below!</p>}
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.description}</li>
          ))}
        </ul>
      </div>
      <div>
        <h1>Create a ToDo</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="todo">ToDo: </label>
            <input
              type="text"
              id="todo"
              value={todoInput}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>
          <div style={{ marginTop: "5px" }}>
            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add ToDo!'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../AuthContext';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import { SORTS } from '../utils';

const FILTERS = {
  all: () => true,
  active: (t) => !t.completed,
  completed: (t) => t.completed,
};

export default function TodoPage() {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getAll()
      .then(setTodos)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const run = async (fn) => {
    setError('');
    try {
      await fn();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  const addTodo = (data) =>
    run(async () => {
      const todo = await api.create(data);
      setTodos((prev) => [todo, ...prev]);
    });

  const updateTodo = (id, updates) =>
    run(async () => {
      const updated = await api.update(id, updates);
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    });

  const deleteTodo = (id) =>
    run(async () => {
      await api.remove(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    });

  const clearCompleted = () =>
    run(async () => {
      await api.clearCompleted();
      setTodos((prev) => prev.filter((t) => !t.completed));
    });

  const query = search.trim().toLowerCase();
  const visible = todos
    .filter(FILTERS[filter])
    .filter((t) => !query || t.title.toLowerCase().includes(query))
    .sort(SORTS[sort].fn);
  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <main className="app">
      <header className="header">
        <h1>Todo</h1>
        <div className="user">
          <span>Hi, {user.name}</span>
          <button className="link accent" onClick={logout}>Log out</button>
        </div>
      </header>
      <TodoForm onAdd={addTodo} />

      {error && <p className="error">{error}</p>}

      <div className="toolbar">
        <input
          type="search"
          className="search"
          placeholder="Search todos…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label className="sort">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : (
        <>
          <ul className="todo-list">
            {visible.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
          {visible.length === 0 && <p className="muted">{query ? 'No todos match your search.' : 'No todos here.'}</p>}

          <footer className="footer">
            <span>{activeCount} item{activeCount !== 1 && 's'} left</span>
            <div className="filters">
              {Object.keys(FILTERS).map((f) => (
                <button
                  key={f}
                  className={filter === f ? 'active' : ''}
                  onClick={() => setFilter(f)}
                >
                  {f[0].toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button className="link" onClick={clearCompleted} disabled={!hasCompleted}>
              Clear completed
            </button>
          </footer>
        </>
      )}
    </main>
  );
}

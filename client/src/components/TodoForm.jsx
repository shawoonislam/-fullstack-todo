import { useState } from 'react';
import { PRIORITIES } from '../utils';

const EMPTY = { title: '', priority: 'medium', dueDate: '' };

export default function TodoForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) return;
    const ok = await onAdd({ ...form, title, dueDate: form.dueDate || null });
    if (ok) setForm(EMPTY);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        name="title"
        value={form.title}
        onChange={update}
        placeholder="What needs to be done?"
        maxLength={200}
        autoFocus
      />
      <div className="form-row">
        <select name="priority" value={form.priority} onChange={update} aria-label="Priority">
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p[0].toUpperCase() + p.slice(1)} priority
            </option>
          ))}
        </select>
        <input
          name="dueDate"
          type="date"
          value={form.dueDate}
          onChange={update}
          aria-label="Due date"
        />
        <button type="submit">Add</button>
      </div>
    </form>
  );
}

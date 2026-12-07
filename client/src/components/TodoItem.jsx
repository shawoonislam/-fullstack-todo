import { useState } from 'react';
import { PRIORITIES, formatDue, isOverdue, toDateInput } from '../utils';

export default function TodoItem({ todo, onUpdate, onDelete, dragHandlers, dragState }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(null);

  const startEdit = () => {
    setDraft({
      title: todo.title,
      priority: todo.priority,
      dueDate: toDateInput(todo.dueDate),
    });
    setEditing(true);
  };

  const cancel = () => setEditing(false);

  const save = async () => {
    const title = draft.title.trim();
    if (!title) return cancel();
    const changes = {};
    if (title !== todo.title) changes.title = title;
    if (draft.priority !== todo.priority) changes.priority = draft.priority;
    if (draft.dueDate !== toDateInput(todo.dueDate)) changes.dueDate = draft.dueDate || null;
    if (Object.keys(changes).length === 0) return cancel();
    if (await onUpdate(todo._id, changes)) cancel();
  };

  const update = (e) => setDraft({ ...draft, [e.target.name]: e.target.value });

  const handleKey = (e) => {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') cancel();
  };

  if (editing) {
    return (
      <li className="todo-item editing">
        <input
          className="edit"
          name="title"
          value={draft.title}
          onChange={update}
          onKeyDown={handleKey}
          maxLength={200}
          autoFocus
        />
        <div className="form-row">
          <select name="priority" value={draft.priority} onChange={update} aria-label="Priority">
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p[0].toUpperCase() + p.slice(1)}
              </option>
            ))}
          </select>
          <input
            name="dueDate"
            type="date"
            value={draft.dueDate}
            onChange={update}
            onKeyDown={handleKey}
            aria-label="Due date"
          />
          <button className="btn-primary" onClick={save}>Save</button>
          <button className="btn-ghost" onClick={cancel}>Cancel</button>
        </div>
      </li>
    );
  }

  const overdue = isOverdue(todo);

  return (
    <li
      className={`todo-item ${todo.completed ? 'done' : ''} ${dragState}`}
      {...dragHandlers}
    >
      {dragHandlers && (
        <span className="handle" title="Drag to reorder" aria-hidden="true">
          ⋮⋮
        </span>
      )}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onUpdate(todo._id, { completed: !todo.completed })}
        aria-label="Toggle complete"
      />
      <div className="body" onDoubleClick={startEdit} title="Double-click to edit">
        <span className="title">{todo.title}</span>
        <div className="meta">
          <span className={`badge ${todo.priority}`}>{todo.priority}</span>
          {todo.dueDate && (
            <span className={`due ${overdue ? 'overdue' : ''}`}>
              {overdue ? 'Overdue · ' : 'Due '}
              {formatDue(todo.dueDate)}
            </span>
          )}
        </div>
      </div>
      <button className="icon" onClick={startEdit} aria-label="Edit">✎</button>
      <button className="icon delete" onClick={() => onDelete(todo._id)} aria-label="Delete">
        ×
      </button>
    </li>
  );
}

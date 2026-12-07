import { useState } from 'react';
import { PRIORITIES, formatDue, isOverdue, toDateInput } from '../utils';
import { CheckIcon, CrossIcon, EditIcon } from './Icons';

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
        <div className="row">
          <span className="circle" aria-hidden="true" />
          <input
            className="edit-input"
            name="title"
            value={draft.title}
            onChange={update}
            onKeyDown={handleKey}
            maxLength={200}
            aria-label="Todo title"
            autoFocus
          />
        </div>
        <div className="create-options">
          <select name="priority" value={draft.priority} onChange={update} aria-label="Priority">
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p[0].toUpperCase() + p.slice(1)} priority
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
          <button className="btn-ghost" onClick={cancel}>Cancel</button>
          <button className="btn-add" onClick={save}>Save</button>
        </div>
      </li>
    );
  }

  const overdue = isOverdue(todo);

  return (
    <li
      className={`todo-item ${todo.completed ? 'done' : ''} ${dragState} ${dragHandlers ? 'draggable' : ''}`}
      {...dragHandlers}
    >
      <button
        className={`check ${todo.completed ? 'checked' : ''}`}
        role="checkbox"
        aria-checked={todo.completed}
        aria-label={todo.completed ? 'Mark as not done' : 'Mark as done'}
        onClick={() => onUpdate(todo._id, { completed: !todo.completed })}
      >
        {todo.completed && <CheckIcon />}
      </button>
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
      <button className="icon" onClick={startEdit} aria-label="Edit">
        <EditIcon />
      </button>
      <button className="icon" onClick={() => onDelete(todo._id)} aria-label="Delete">
        <CrossIcon size={16} />
      </button>
    </li>
  );
}

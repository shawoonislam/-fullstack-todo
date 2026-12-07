import mongoose from 'mongoose';
import Todo from '../models/Todo.js';

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

const EDITABLE = ['title', 'completed', 'priority', 'dueDate'];

// Only copy fields the client is allowed to set; '' dueDate clears it
const pickFields = (body) => {
  const out = {};
  for (const key of EDITABLE) {
    if (body[key] !== undefined) out[key] = body[key];
  }
  if (out.dueDate === '') out.dueDate = null;
  return out;
};

// GET /api/todos
export const getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    next(err);
  }
};

// POST /api/todos
export const createTodo = async (req, res, next) => {
  try {
    const todo = await Todo.create({ ...pickFields(req.body), user: req.user._id });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/todos/:id
export const updateTodo = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid id' });
    const updates = pickFields(req.body);

    const todo = await Todo.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, updates, {
      new: true,
      runValidators: true,
    });
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/todos/:id
export const deleteTodo = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid id' });
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json({ message: 'Todo deleted', id: todo._id });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/todos/completed
export const clearCompleted = async (req, res, next) => {
  try {
    const result = await Todo.deleteMany({ user: req.user._id, completed: true });
    res.json({ deleted: result.deletedCount });
  } catch (err) {
    next(err);
  }
};

import { Response } from 'express';
import mongoose from 'mongoose';
import Task from '../model/Task';
import { AuthRequest } from '../middleWare/auth';

const getValidObjectId = (id: string | string[] | undefined): string | null => {
  const rawId = Array.isArray(id) ? id[0] : id;
  return rawId && mongoose.isValidObjectId(rawId) ? rawId : null;
};

// Create a task – attach userId from the authenticated user
export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, dueDate, category, completed } = req.body;
    if (typeof title !== 'string' || !title.trim()) {
      res.status(400).json({ error: 'Task title is required' });
      return;
    }

    const task = new Task({
      title: title.trim(),
      description,
      dueDate: dueDate || undefined,
      category,
      completed: Boolean(completed),
      userId: req.user!._id,
    });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

// Get all active tasks – belong to the user and exclude soft-deleted tasks
export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find({ userId: req.user!._id, deletedAt: null })
      .sort({ createdAt: -1 })
      .lean();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Get a single active task by ID
export const getTaskById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taskId = getValidObjectId(req.params.id);
    if (!taskId) {
      res.status(400).json({ error: 'Invalid task ID' });
      return;
    }

    const task = await Task.findOne({ _id: taskId, userId: req.user!._id, deletedAt: null }).lean();
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Update a task – verify ownership and ensure task is not trashed
export const updateTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taskId = getValidObjectId(req.params.id);
    if (!taskId) {
      res.status(400).json({ error: 'Invalid task ID' });
      return;
    }

    const task = await Task.findOne({ _id: taskId, userId: req.user!._id, deletedAt: null });
    if (!task) {
      res.status(404).json({ error: "Task not found or you don't have permission" });
      return;
    }

    const { title, description, dueDate, category, completed } = req.body;
    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        res.status(400).json({ error: 'Task title cannot be empty' });
        return;
      }
      task.title = title.trim();
    }
    if (description !== undefined) task.description = description;
    if (dueDate !== undefined) task.dueDate = dueDate ? new Date(dueDate) : null;
    if (category !== undefined) task.category = category;
    if (completed !== undefined) task.completed = Boolean(completed);

    await task.save();
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

// Soft delete a task – verify ownership and set deletedAt
export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taskId = getValidObjectId(req.params.id);
    if (!taskId) {
      res.status(400).json({ error: 'Invalid task ID' });
      return;
    }

    const task = await Task.findOneAndUpdate(
      { _id: taskId, userId: req.user!._id, deletedAt: null },
      { $set: { deletedAt: new Date() } },
      { new: true }
    );
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.json({ message: 'Task moved to trash' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Get all trashed tasks (soft-deleted)
export const getTrashedTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find({
      userId: req.user!._id,
      deletedAt: { $exists: true, $ne: null },
    })
      .sort({ deletedAt: -1 })
      .lean();

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Restore a task from trash
export const restoreTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taskId = getValidObjectId(req.params.id);
    if (!taskId) {
      res.status(400).json({ error: 'Invalid task ID' });
      return;
    }

    const task = await Task.findOneAndUpdate(
      { _id: taskId, userId: req.user!._id, deletedAt: { $ne: null } },
      { $set: { deletedAt: null } },
      { new: true }
    );
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.json({ message: 'Task restored', task });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Permanently delete a task (hard delete)
export const permanentDeleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taskId = getValidObjectId(req.params.id);
    if (!taskId) {
      res.status(400).json({ error: 'Invalid task ID' });
      return;
    }

    const task = await Task.findOneAndDelete({ _id: taskId, userId: req.user!._id });
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.json({ message: 'Task permanently deleted' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
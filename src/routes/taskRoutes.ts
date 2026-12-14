import { Router } from 'express';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTrashedTasks,
  restoreTask,
  permanentDeleteTask,
} from '../controllers/taskControllers';
import { protect } from '../middleWare/auth';

const router = Router();
router.use(protect);

// Trash routes (defined before /:id so /trash doesn't match /:id)
router.get('/trash', getTrashedTasks);

router.post('/', createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.put('/:id/restore', restoreTask);
router.delete('/:id/permanent', permanentDeleteTask);

export default router;
import { Router } from 'express';
import {
  getTasks,
  createTaskController,
  updateTaskStatusController,
  deleteTaskController
} from '../controllers/tasks';
import { validateCreateTask, validateTaskStatus, validateIdParam } from '../middleware/validation';

const router = Router();

//get  /api/tasks - getTasks - can filter by project/status
router.get('/', getTasks);

//post /api/tasks - createTaskController - validate input first
router.post('/', validateCreateTask, createTaskController);

//patch /api/tasks/:id - updateTaskStatusController - only status changes
router.patch('/:id', validateIdParam, validateTaskStatus, updateTaskStatusController);

//delete /api/tasks/:id - deleteTaskController - careful with this
router.delete('/:id', validateIdParam, deleteTaskController);

export default router;
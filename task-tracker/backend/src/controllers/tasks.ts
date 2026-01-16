import { Request, Response } from 'express';
import {
  getAllTasks,
  createTask,
  getTaskById,
  updateTaskStatus,
  deleteTask
} from '../db/queries';
import { getProject } from './projects';
import { CreateTaskRequest, ApiResponse, Task, TaskFilters } from '../models/types';

// Get all tasks with optional filtering
export const getTasks = async (req: Request, res: Response<ApiResponse<Task[]>>) => {
  try {
    const { projectId, status } = req.query;
    const filters: TaskFilters = {};

    if (projectId) {
      const projectIdNum = parseInt(projectId as string);
      if (!isNaN(projectIdNum)) {
        filters.projectId = projectIdNum;
      }
    }

    if (status && ['todo', 'in_progress', 'done'].includes(status as string)) {
      filters.status = status as 'todo' | 'in_progress' | 'done';
    }

    const tasks = await getAllTasks(filters);
    res.json({
      success: true,
      data: tasks
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch tasks'
    });
  }
};

// Create a new task
export const createTaskController = async (
  req: Request<{}, ApiResponse<Task>, CreateTaskRequest>,
  res: Response<ApiResponse<Task>>
) => {
  try {
    const { projectId } = req.body;

    // Verify project exists
    const project = await getProject(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    const task = await createTask(req.body);
    res.status(201).json({
      success: true,
      data: task,
      message: 'Task created successfully'
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create task'
    });
  }
};

// Update task status
export const updateTaskStatusController = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<Task>>
) => {
  try {
    const taskId = parseInt(req.params.id);
    const { status } = req.body;

    const task = await updateTaskStatus(taskId, status);
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    res.json({
      success: true,
      data: task,
      message: 'Task status updated successfully'
    });
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update task status'
    });
  }
};

// Delete a task
export const deleteTaskController = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<null>>
) => {
  try {
    const taskId = parseInt(req.params.id);

    const deleted = await deleteTask(taskId);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    res.json({
      success: true,
      data: null,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete task'
    });
  }
};
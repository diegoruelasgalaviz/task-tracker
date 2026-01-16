import pool from './connection';
import { Project, Task, CreateProjectRequest, CreateTaskRequest, TaskFilters } from '../models/types';

// Project Queries
export async function getAllProjects(): Promise<Project[]> {
  const result = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
  return result.rows;
}

export async function createProject(projectData: CreateProjectRequest): Promise<Project> {
  const { name } = projectData;
  const result = await pool.query(
    'INSERT INTO projects (name) VALUES ($1) RETURNING *',
    [name]
  );
  return result.rows[0];
}

export async function getProjectById(id: number): Promise<Project | null> {
  const result = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
  return result.rows[0] || null;
}

// Task Queries
export async function getAllTasks(filters?: TaskFilters): Promise<Task[]> {
  let query = `
    SELECT t.*, p.name as project_name
    FROM tasks t
    LEFT JOIN projects p ON t.project_id = p.id
  `;
  const values: any[] = [];
  const conditions: string[] = [];

  if (filters?.projectId) {
    conditions.push(`t.project_id = $${values.length + 1}`);
    values.push(filters.projectId);
  }

  if (filters?.status) {
    conditions.push(`t.status = $${values.length + 1}`);
    values.push(filters.status);
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' ORDER BY t.created_at DESC';

  const result = await pool.query(query, values);
  return result.rows;
}

export async function createTask(taskData: CreateTaskRequest): Promise<Task> {
  const { title, description, status, projectId, assignee } = taskData;
  const result = await pool.query(
    `INSERT INTO tasks (title, description, status, project_id, assignee)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [title, description || null, status || 'todo', projectId, assignee || null]
  );
  return result.rows[0];
}

export async function getTaskById(id: number): Promise<Task | null> {
  const result = await pool.query(
    `SELECT t.*, p.name as project_name
     FROM tasks t
     LEFT JOIN projects p ON t.project_id = p.id
     WHERE t.id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

export async function updateTaskStatus(id: number, status: 'todo' | 'in_progress' | 'done'): Promise<Task | null> {
  const result = await pool.query(
    'UPDATE tasks SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
    [status, id]
  );
  return result.rows[0] || null;
}

export async function deleteTask(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}
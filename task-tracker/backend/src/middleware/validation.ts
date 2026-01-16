import { Request, Response, NextFunction } from 'express';
import { CreateProjectRequest, CreateTaskRequest } from '../models/types';

const validateRequired = (value: any, fieldName: string): string | null => {
  if (value === undefined || value === null || value === '') {
    return `${fieldName} is required`;
  }
  return null;
};

const validateString = (value: any, fieldName: string, maxLength?: number): string | null => {
  if (typeof value !== 'string') {
    return `${fieldName} must be a string`;
  }
  if (maxLength && value.length > maxLength) {
    return `${fieldName} must be less than ${maxLength} characters`;
  }
  return null;
};

const validateEnum = (value: any, fieldName: string, allowedValues: string[]): string | null => {
  if (!allowedValues.includes(value)) {
    return `${fieldName} must be one of: ${allowedValues.join(', ')}`;
  }
  return null;
};

const validateNumber = (value: any, fieldName: string): string | null => {
  if (typeof value !== 'number' || isNaN(value)) {
    return `${fieldName} must be a number`;
  }
  return null;
};

// validates project must have a name and it must be no too long
export const validateCreateProject = (req: Request, res: Response, next: NextFunction) => {
  const { name }: CreateProjectRequest = req.body;
  const errors: string[] = [];

  const nameError = validateRequired(name, 'name') || validateString(name, 'name', 255);
  if (nameError) errors.push(nameError);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

// validates task must have title and projectId, status must be todo/in_progress/done, description and assignee are optional 
export const validateCreateTask = (req: Request, res: Response, next: NextFunction) => {
  const { title, projectId, status, description, assignee }: CreateTaskRequest = req.body;
  const errors: string[] = [];

  const titleError = validateRequired(title, 'title') || validateString(title, 'title', 255);
  if (titleError) errors.push(titleError);

  const projectIdError = validateRequired(projectId, 'projectId') || validateNumber(projectId, 'projectId');
  if (projectIdError) errors.push(projectIdError);

  if (status !== undefined) {
    const statusError = validateEnum(status, 'status', ['todo', 'in_progress', 'done']);
    if (statusError) errors.push(statusError);
  }

  if (description !== undefined && description !== null) {
    const descError = validateString(description, 'description');
    if (descError) errors.push(descError);
  }

  if (assignee !== undefined && assignee !== null) {
    const assigneeError = validateString(assignee, 'assignee', 255);
    if (assigneeError) errors.push(assigneeError);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

// validates task status update must have status field and it must be todo, in_progress, or done
export const validateTaskStatus = (req: Request, res: Response, next: NextFunction) => {
  const { status } = req.body;
  const errors: string[] = [];

  const statusError = validateRequired(status, 'status') ||
                      validateEnum(status, 'status', ['todo', 'in_progress', 'done']);
  if (statusError) errors.push(statusError);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

// validates URL parameter ID must be a valid number
export const validateIdParam = (req: Request, res: Response, next: NextFunction) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid ID parameter'
    });
  }
  req.params.id = id.toString();
  next();
};
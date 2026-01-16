import { Request, Response } from 'express';
import { getAllProjects, createProject, getProjectById } from '../db/queries';
import { CreateProjectRequest, ApiResponse, Project } from '../models/types';

// Get projects
export const getProjects = async (req: Request, res: Response<ApiResponse<Project[]>>) => {
  try {
    const projects = await getAllProjects();
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch projects'
    });
  }
};

// Create Project
export const createProjectController = async (
  req: Request<{}, ApiResponse<Project>, CreateProjectRequest>,
  res: Response<ApiResponse<Project>>
) => {
  try {
    const project = await createProject(req.body);
    res.status(201).json({
      success: true,
      data: project,
      message: 'Project created successfully'
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create project'
    });
  }
};

// GetProjectByID


//is a get the correct way, for production ready im not sure
export const getProject = async (projectId: number): Promise<Project | null> => {
  try {
    
    return await getProjectById(projectId);
  } catch (error) {
    console.error('Error fetching project:', error);
    return null;
  }
};
import { Router } from 'express';
import { getProjects, createProjectController } from '../controllers/projects';
import { validateCreateProject } from '../middleware/validation';

const router = Router();

//get  /api/projects - getProjects - basic list
router.get('/', getProjects);

//post /api/projects - createProjectController - need validation
router.post('/', validateCreateProject, createProjectController);

export default router;
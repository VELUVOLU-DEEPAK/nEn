import { Router } from 'express';
// import { createWorkflow, getWorkflows } from '../controllers/workflow.controller'; // Assuming controllers exist

const workflowRouter = Router();

// Example routes (replace with actual controller calls)
workflowRouter.get('/', (req, res) => res.json({ message: 'Get all workflows' }));
workflowRouter.post('/', (req, res) => res.json({ message: 'Create a workflow' }));

export default workflowRouter;

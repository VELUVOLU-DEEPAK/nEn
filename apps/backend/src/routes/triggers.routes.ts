import { Router } from 'express';
// import { createTrigger, getTriggers } from '../controllers/triggers.controller'; // Assuming controllers exist

const triggersRouter = Router();

// Example routes (replace with actual controller calls)
triggersRouter.get('/', (req, res) => res.json({ message: 'Get all triggers' }));
triggersRouter.post('/', (req, res) => res.json({ message: 'Create a trigger' }));

export default triggersRouter;

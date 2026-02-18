import { Router } from 'express';
import userController from '../controller/user.controller.js';


const router:Router = Router();

// Create a new user
router.post('/', userController.createUser);

export default router;
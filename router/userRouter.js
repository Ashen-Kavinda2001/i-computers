import express from 'express';
import { createUser,getAllUsers,userloging } from '../controllers/usereController.js';


const userRouter = express.Router();
userRouter.post('/', createUser);
userRouter.get('/', getAllUsers);
userRouter.post('/login', userloging);

export default userRouter;

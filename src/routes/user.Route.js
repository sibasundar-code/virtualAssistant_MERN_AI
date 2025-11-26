import express from 'express';
import AuthController from '../controllers/auth/auth.controller.js';
export const userRoute=express.Router();

userRoute.post('/',AuthController.store);
userRoute.post('/login',AuthController.login);
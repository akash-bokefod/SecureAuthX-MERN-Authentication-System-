import express from 'express';
const router=express.Router();
import { signup,login, resetPassword, sendLinkEmail} from '../controllers/auth.controllers.js';
import { signupSchema,loginSchema, resetPasswordSchema, emailSchema } from "../validators/auth.validator.js";
import { validate } from "../middlewares/validate.middlewares.js";
import { verifyToken } from '../middlewares/verifyToken.middleware.js';


router.post("/signup",validate(signupSchema),signup)
router.post("/login",validate(loginSchema),login);
router.post("/resetPassword",validate(emailSchema),sendLinkEmail);
router.post("/resetPassword/:token",validate(resetPasswordSchema),verifyToken,resetPassword);

export default router
import Joi from "joi";

export const signupSchema = Joi.object({
  username: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
}).options({ stripUnknown: true });

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
}).options({ stripUnknown: true });

export const resetPasswordSchema = Joi.object({
  password: Joi.string().min(6).required()
}).options({ stripUnknown: true });

export const emailSchema = Joi.object({
  email: Joi.string().email().required(),
}).options({ stripUnknown: true });

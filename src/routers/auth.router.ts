import { Router } from "express";
import { AuthService } from "../services/auth/auth.service";
import { AuthController } from "../controllers/auth/auth.controller";
import {
  validateSignin,
  validateSignup,
} from "../middlewares/validations/auth.validation.middleware";

const authRouter = Router();

const authService = new AuthService();
const authCController = new AuthController(authService);

authRouter.post(
  "/signup",
  validateSignup,
  authCController.signup.bind(authCController)
);
authRouter.post(
  "/signin",
  validateSignin,
  authCController.signin.bind(authCController)
);

export default authRouter;

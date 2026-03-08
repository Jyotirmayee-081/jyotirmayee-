import express from "express";
import { signup, login , logout} from "../controllers/authControllers.js";
import {
  signupValidation,
  loginValidation,} from "../validation/authValidation.js";
import { validate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signupValidation, validate, signup);
router.post("/login", loginValidation, validate, login);

router.post("/logout", logout);

export default router;
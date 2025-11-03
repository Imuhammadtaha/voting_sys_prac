import express from "express";
import {
  LoginController,
  SignUpController,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", SignUpController);

router.post("/login", LoginController);

export default router;

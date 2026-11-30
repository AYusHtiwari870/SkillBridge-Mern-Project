import express from "express";
import {
  register,
  login,
  logout,
  getme,
} from "../Controllers/authControllers.js";
import asyncHandler from "../utils/asyncHandler.js";
import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.post("/logout", asyncHandler(logout));
router.get("/me", asyncHandler(authMiddleware),asyncHandler(getme));

export default router;

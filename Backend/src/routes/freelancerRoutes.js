import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  activeFreelancer,
  getFreelancerProfile,
} from "../Controllers/freelancerController.js";
const router = express.Router();

router.post(
  "/active",
  asyncHandler(authMiddleware),
  asyncHandler(activeFreelancer),
);
router.get("/:id", asyncHandler(getFreelancerProfile));

export default router;

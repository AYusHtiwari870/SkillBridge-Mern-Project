import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  activeFreelancer,
  getFreelancerProfile,
} from "../Controllers/freelancerController.js";
import upload from "../config/Upload.js";

const router = express.Router();

router.post(
  "/active",
  asyncHandler(authMiddleware),
  upload.fields([
    { name: "profilepic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asyncHandler(activeFreelancer),
);
router.get("/:id", asyncHandler(getFreelancerProfile));

export default router;

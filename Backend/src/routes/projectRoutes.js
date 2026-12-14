import express, { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
  getProjectDetails,
} from "../Controllers/projectControllers.js";
const router = express.Router();

// Create project
router.post("/", asyncHandler(authMiddleware), asyncHandler(createProject));

// Update Project
router.put("/", asyncHandler(authMiddleware), asyncHandler(updateProject));

// Delete Project
router.delete("/", asyncHandler(authMiddleware), asyncHandler(deleteProject));

// Get all the project of a client
router.get(
  "/my-projects",
  asyncHandler(authMiddleware),
  asyncHandler(getClientProjects),
);

// Get all projects
router.get("/", asyncHandler(getAllProjects));
router.get("/:projectId", asyncHandler(getProjectDetails));

export default router;

import express, { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import roleCheckMiddleWare from "../middleware/roleCheckMiddleWare.js";
import {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
  getProjectDetails,
  applyProject,
  acceptProposal,
  markProjectComplete,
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
// Get a single project
router.get("/:projectId", asyncHandler(getProjectDetails));

// Apply on a project
router.post(
  "/apply",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleWare("freelancer")),
  asyncHandler(applyProject),
);

router.post(
  "/accept",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleWare("client")),
  asyncHandler(acceptProposal),
);

router.post(
  "/mark-complete",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleWare("client")),
  asyncHandler(markProjectComplete),
);

export default router;

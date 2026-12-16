import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancer,
  getMyApplication,
} from "../Controllers/freelancerController.js";
import upload from "../config/Upload.js";
import roleCheckMiddleWare from "../middleware/roleCheckMiddleWare.js";

const router = express.Router();

router.post(
  "/active",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleWare("client")),
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asyncHandler(activeFreelancer),
);
router.get("/", asyncHandler(getAllFreelancer));
router.get(
  "/my-applications",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleWare("freelancer")),
  asyncHandler(getMyApplication),
);
router.get("/:id", asyncHandler(getFreelancerProfile)); // if we have /id in our route make sure it can be at last 

export default router;

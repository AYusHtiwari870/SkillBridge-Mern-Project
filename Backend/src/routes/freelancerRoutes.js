import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancer,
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
router.get("/:id", asyncHandler(getFreelancerProfile));
router.get("/", asyncHandler(getAllFreelancer));

export default router;

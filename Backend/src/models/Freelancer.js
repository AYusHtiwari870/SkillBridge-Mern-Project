import mongoose from "mongoose";

const freelancerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    bio: { type: string },
    skills: { type: [string], default: [] },
    hourlyRate: { type: number, default: 0 },
    experience: { type: string },
    projects: {
      type: [{ title: string, details: string, link: string }],
      default: [],
    },
    profilePic: string,
    resume: string,
  },
  { timestamps: true },
);

const FreelancerModel = mongoose.model("freelancers", freelancerSchema);

export default FreelancerModel;

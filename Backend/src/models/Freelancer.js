import mongoose from "mongoose";

const freelancerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    bio: { type: String },
    skills: { type: [String], default: [] },
    hourlyRate: { type: Number, default: 0 },
    experience: { type: String },
    projects: {
      type: [{ title: String, details: String, link: String }],
      default: [],
    },
    profilePic: { type: String },
    resume: { type: String },
    location: { type: String },
    expertise: { type: String },
  },
  { timestamps: true },
);

const FreelancerModel = mongoose.model("freelancers", freelancerSchema);

export default FreelancerModel;

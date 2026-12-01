import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    title: { type: String, required: true },
    description: { type: string },
    budget: { type: number, required: true },
    status: {
      type: string,
      enum: ["open", "in-progress", "completed"],
      default: "pending",
    },
    deadline: { type: Date },
  },
  { timestamps: true },
);
const projectModel = mongoose.model("projects", projectSchema);

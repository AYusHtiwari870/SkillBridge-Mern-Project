import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    title: { type: String, required: true },
    description: { type: String },
    budget: { type: Number, required: true },
    category:{type:String},
    requiredSkills: { type: [String] },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    deadline: { type: Date },
  },
  { timestamps: true },
);
const projectModel = mongoose.model("projects", projectSchema);

export default projectModel
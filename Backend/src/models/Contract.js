import mongoose from "mongoose";

const contractSchema = new mongoose.Schema(
  {
    freelance: { type: mongoose.Schema.Types.ObjectId, ref: "freelancers" },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    proposal: { type: mongoose.Schema.Types.ObjectId, ref: "proposals" },
    aggredAmount: { type: Number },
    status: {
      type: String,
      enum: ["active", "completed", "terminated"],
      default: "active",
    },
  },
  { timestamps: true },
);

const contractModel = mongoose.model("contracts", contractSchema);
export default contractModel;

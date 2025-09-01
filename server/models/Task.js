import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  done: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Task", TaskSchema);

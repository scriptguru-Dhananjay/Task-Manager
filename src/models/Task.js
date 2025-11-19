import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: String,
  priority: String,
  assignedTo: String,
  dueDate: String
}, { timestamps: true });

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);

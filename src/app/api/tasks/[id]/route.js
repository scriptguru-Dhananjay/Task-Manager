import { connectDB } from "@/lib/db";
import Task from "@/models/Task";

export async function PUT(req, context) {
  const { id } = await context.params;   
  await connectDB();

  const data = await req.json();
  const updated = await Task.findByIdAndUpdate(id, data, { new: true });

  return Response.json(updated);
}

export async function DELETE(req, context) {
  const { id } = await context.params;     
  await connectDB();

  await Task.findByIdAndDelete(id);

  return Response.json({ success: true });
}

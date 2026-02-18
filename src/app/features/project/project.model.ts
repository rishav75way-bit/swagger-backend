import mongoose from "mongoose";

export interface IProject {
  _id: mongoose.Types.ObjectId;
  baseUrl: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new mongoose.Schema<IProject>(
  {
    baseUrl: { type: String, required: true },
    name: { type: String, required: true },
  },
  { timestamps: true }
);

projectSchema.index({ createdAt: -1 });

export const Project = mongoose.model<IProject>("Project", projectSchema);

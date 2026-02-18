import mongoose from "mongoose";
import { HTTP_METHODS, type HttpMethod } from "../../common/constants/index.js";

export interface IEndpoint {
  _id: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  path: string;
  method: HttpMethod;
  name?: string;
  payload?: unknown;
  headers?: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

const endpointSchema = new mongoose.Schema<IEndpoint>(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
    path: { type: String, required: true },
    method: { type: String, enum: HTTP_METHODS, required: true },
    name: { type: String },
    payload: { type: mongoose.Schema.Types.Mixed },
    headers: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

endpointSchema.index({ projectId: 1, createdAt: -1 });

export const Endpoint = mongoose.model<IEndpoint>("Endpoint", endpointSchema);

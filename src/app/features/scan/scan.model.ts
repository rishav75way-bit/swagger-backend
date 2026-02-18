import mongoose, { Schema } from "mongoose";

export interface IScanResult {
  endpointId: mongoose.Types.ObjectId;
  status: number;
  durationMs: number;
  success: boolean;
  responseStructure: unknown;
  anomalies: string[];
}

export interface IScanSession {
  _id: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  endpointIds: mongoose.Types.ObjectId[];
  results: IScanResult[];
  startedAt: Date;
  completedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const scanResultSchema = new mongoose.Schema<IScanResult>(
  {
    endpointId: { type: mongoose.Schema.Types.ObjectId, ref: "Endpoint", required: true },
    status: { type: Number, required: true },
    durationMs: { type: Number, required: true },
    success: { type: Boolean, required: true },
    responseStructure: { type: Schema.Types.Mixed },
    anomalies: { type: [String], default: [] },
  },
  { _id: false }
);

const scanSessionSchema = new mongoose.Schema<IScanSession>(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
    endpointIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Endpoint" }],
    results: [scanResultSchema],
    startedAt: { type: Date, required: true },
    completedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

scanSessionSchema.index({ projectId: 1, createdAt: -1 });
scanSessionSchema.index({ createdAt: -1 });

export const ScanSession = mongoose.model<IScanSession>("ScanSession", scanSessionSchema);

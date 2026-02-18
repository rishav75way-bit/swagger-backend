import "dotenv/config";
import mongoose from "mongoose";
import { getEnv } from "./common/config/env.js";
import { createApp } from "./app.js";

const app = createApp();

async function start(): Promise<void> {
  const env = getEnv();
  await mongoose.connect(env.MONGODB_URI);
  app.listen(env.PORT, () => {
    process.stdout.write(`Server listening on port ${env.PORT}\n`);
  });
}

start().catch((err) => {
  process.stderr.write(String(err));
  process.exit(1);
});

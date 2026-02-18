import { GoogleGenerativeAI } from "@google/generative-ai";
import { getEnv } from "../config/env.js";
import type { GeminiDocumentationInput } from "../types/index.js";

let client: GoogleGenerativeAI | null = null;

function getClient(): GoogleGenerativeAI {
  if (!client) {
    const env = getEnv();
    client = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  }
  return client;
}

export async function generateDocumentationText(input: GeminiDocumentationInput): Promise<string> {
  const modelNames = [
    "gemini-2.5-flash",
    "gemini-2.0-flash-exp",
    "gemini-2.0-flash-thinking-exp",
    "gemini-1.5-pro",
    "gemini-1.5-flash",
    "gemini-pro",
    "gemini-1.0-pro",
  ];
  const gen = getClient();
  const responseStructureStr = JSON.stringify(input.responseStructure).substring(0, 5000);
  const prompt = `You are an API documentation writer. Given the following structured API scan result, produce clear, concise human-readable documentation. Do not invent data. Only describe what is provided.

Endpoint: ${input.method} ${input.endpointPath}
Status: ${input.status}
Response time: ${input.durationMs}ms
Response structure (schema-like): ${responseStructureStr}
Anomalies or notes: ${input.anomalies.length ? input.anomalies.join(", ") : "None"}

Output only the documentation text, no meta-commentary.`;

  let lastError: Error | null = null;
  for (const modelName of modelNames) {
    try {
      const model = gen.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      if (!text) throw new Error("Empty Gemini response");
      return text.trim();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      continue;
    }
  }
  const errorMessage = lastError?.message || "All model attempts failed";
  throw new Error(`Gemini API error: ${errorMessage}`);
}

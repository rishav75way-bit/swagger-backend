import mongoose from "mongoose";
import { ScanSession } from "../scan/scan.model.js";
import { Endpoint } from "../endpoint/endpoint.model.js";
import { Project } from "../project/project.model.js";
import { generateDocumentationText } from "../../common/clients/geminiClient.js";
import type { GeminiDocumentationInput } from "../../common/types/index.js";

export interface EndpointDocumentation {
  endpointId: string;
  path: string;
  method: string;
  status: number;
  durationMs: number;
  documentationText: string;
  anomalies: string[];
}

export async function generateDocsForScanSession(
  scanSessionId: string
): Promise<EndpointDocumentation[]> {
  if (!mongoose.isValidObjectId(scanSessionId)) {
    const err = new Error("Scan session not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  const session = await ScanSession.findById(scanSessionId).lean();
  if (!session) {
    const err = new Error("Scan session not found") as Error & { code: string };
    err.code = "NOT_FOUND";
    throw err;
  }
  const endpointIds = session.results.map((r) => r.endpointId);
  const endpoints = await Endpoint.find({ _id: { $in: endpointIds } }).lean();
  const endpointMap = new Map(endpoints.map((e) => [e._id.toString(), e]));
  const results: EndpointDocumentation[] = [];
  for (const result of session.results) {
    const ep = endpointMap.get(result.endpointId.toString());
    const path = ep?.path ?? "";
    const method = ep?.method ?? "GET";
    const input: GeminiDocumentationInput = {
      endpointPath: path,
      method,
      status: result.status,
      durationMs: result.durationMs,
      responseStructure: result.responseStructure,
      anomalies: result.anomalies,
    };
    let documentationText: string;
    try {
      documentationText = await generateDocumentationText(input);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : String(e);
      documentationText = `**Documentation Generation Failed**

The API endpoint was scanned successfully, but automatic documentation generation encountered an error: ${errorMessage}

**Scan Results:**
- Status Code: ${result.status}
- Response Time: ${result.durationMs}ms
- Success: ${result.success ? "Yes" : "No"}
${result.anomalies.length > 0 ? `- Warnings: ${result.anomalies.join(", ")}` : ""}

**Response Structure:**
\`\`\`json
${JSON.stringify(result.responseStructure, null, 2)}
\`\`\``;
    }
    results.push({
      endpointId: result.endpointId.toString(),
      path,
      method,
      status: result.status,
      durationMs: result.durationMs,
      documentationText,
      anomalies: result.anomalies,
    });
  }
  return results;
}

export function buildMarkdownFromDocs(
  projectName: string,
  docs: EndpointDocumentation[]
): string {
  const lines: string[] = [
    `# API Documentation: ${projectName}`,
    "",
    `Generated at ${new Date().toISOString()}`,
    "",
    "---",
    "",
  ];
  for (const d of docs) {
    lines.push(`## ${d.method} ${d.path}`);
    lines.push("");
    lines.push(`- **Status:** ${d.status}`);
    lines.push(`- **Response time:** ${d.durationMs}ms`);
    if (d.anomalies.length > 0) {
      lines.push(`- **Warnings:** ${d.anomalies.join(", ")}`);
    }
    lines.push("");
    lines.push(d.documentationText);
    lines.push("");
    lines.push("---");
    lines.push("");
  }
  return lines.join("\n");
}

export async function getMarkdownExport(
  scanSessionId: string
): Promise<{ markdown: string; filename: string }> {
  const docs = await generateDocsForScanSession(scanSessionId);
  const session = await ScanSession.findById(scanSessionId).select("projectId").lean();
  const projectId = session?.projectId;
  const project = projectId
    ? await Project.findById(projectId).select("name").lean()
    : null;
  const projectName = project?.name ?? "API";
  const markdown = buildMarkdownFromDocs(projectName, docs);
  return { markdown, filename: `api-docs-${scanSessionId}.md` };
}

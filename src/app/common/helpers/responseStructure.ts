export function captureResponseStructure(body: unknown): unknown {
  if (body === null || body === undefined) return null;
  if (typeof body !== "object") return typeof body;
  if (Array.isArray(body)) {
    if (body.length === 0) return { __array: true, __length: 0 };
    const sample = captureResponseStructure(body[0]);
    return { __array: true, __length: body.length, __itemShape: sample };
  }
  const acc: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body)) {
    acc[key] = typeof value === "object" && value !== null && !Array.isArray(value)
      ? captureResponseStructure(value)
      : typeof value;
  }
  return acc;
}

// The single normalized profile shape that every data source maps into.
// File-based loader (stdio) and Supabase loader (hosted) each produce this,
// so the tool definitions never need to know where the data came from.

export interface NormalizedBasic {
  name: string;
  current_role: string;
  current_company: string;
  location: string;
  bio: string;
  availability: string;
  preferred_stack: string[];
  links: Record<string, string | undefined>;
}

export interface NormalizedProfile {
  basic: NormalizedBasic;
  experience: unknown[];
  projects: unknown[];
  skills: unknown[];
  education: unknown[];
  certifications: unknown[];
}

// JSON Schema for a tool's input (MCP `inputSchema`).
export interface JsonObjectSchema {
  type: "object";
  properties: Record<string, unknown>;
  required?: string[];
}

export interface ToolDef {
  name: string;
  description: string;
  inputSchema: JsonObjectSchema;
  // Pure selector: given the normalized profile, return the tool's result data.
  select: (profile: NormalizedProfile) => unknown;
}

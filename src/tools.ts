import type { ToolDef } from "./types.js";

const NO_ARGS = { type: "object" as const, properties: {} };

// The canonical profile tool set. Add a tool HERE once — every server
// (stdio, HTTP, library consumers) picks it up automatically.
export const TOOLS: ToolDef[] = [
  {
    name: "get_profile",
    description:
      "Get basic profile info: name, current role, company, location, bio, availability, preferred stack, and contact links.",
    inputSchema: NO_ARGS,
    select: (p) => p.basic,
  },
  {
    name: "get_experience",
    description:
      "Get full work experience history: companies, roles, dates, descriptions, and key achievements.",
    inputSchema: NO_ARGS,
    select: (p) => p.experience,
  },
  {
    name: "get_projects",
    description:
      "Get portfolio projects with tech stack, problem solved, specific role/contribution, and links (GitHub / live).",
    inputSchema: NO_ARGS,
    select: (p) => p.projects,
  },
  {
    name: "get_skills",
    description:
      "Get skills list with categories (Frontend, Backend, AI, etc.) and proficiency levels.",
    inputSchema: NO_ARGS,
    select: (p) => p.skills,
  },
  {
    name: "get_education",
    description:
      "Get education history and certifications: institutions, degrees, dates, notable details, plus professional certifications with any verification credentials.",
    inputSchema: NO_ARGS,
    select: (p) => ({ education: p.education, certifications: p.certifications }),
  },
];

export function findTool(name: string): ToolDef | undefined {
  return TOOLS.find((t) => t.name === name);
}

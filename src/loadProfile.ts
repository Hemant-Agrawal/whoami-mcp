import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import type { NormalizedProfile } from "./types.js";

// Map a raw profile JSON object into the NormalizedProfile the tools read.
// The file/remote shape mirrors profile.example.json.
function normalize(raw: Record<string, unknown>): NormalizedProfile {
  return {
    basic: (raw.basic as NormalizedProfile["basic"]) ?? ({} as NormalizedProfile["basic"]),
    experience: (raw.experience as unknown[]) ?? [],
    projects: (raw.projects as unknown[]) ?? [],
    skills: (raw.skills as unknown[]) ?? [],
    education: (raw.education as unknown[]) ?? [],
    certifications: (raw.certifications as unknown[]) ?? [],
  };
}

function filePath(): string {
  return process.env.PROFILE_PATH
    ? resolve(process.env.PROFILE_PATH)
    : resolve(process.cwd(), "profile.json");
}

async function fromUrl(url: string): Promise<NormalizedProfile> {
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`whoami: failed to fetch profile from ${url} (HTTP ${res.status}).`);
  }
  return normalize((await res.json()) as Record<string, unknown>);
}

function fromFile(): NormalizedProfile {
  const path = filePath();
  if (!existsSync(path)) {
    throw new Error(
      `whoami: profile file not found at ${path}.\n` +
        `Set PROFILE_URL to fetch it over HTTP, set PROFILE_PATH, or place a ` +
        `profile.json next to where you run the server (copy profile.example.json).`
    );
  }
  return normalize(JSON.parse(readFileSync(path, "utf-8")) as Record<string, unknown>);
}

// Load the profile. Source precedence:
//   PROFILE_URL   — fetch the JSON over HTTP (gist, hosted API, …)
//   PROFILE_PATH  — read this file
//   ./profile.json — default file in the working directory
export async function loadProfile(): Promise<NormalizedProfile> {
  const url = process.env.PROFILE_URL?.trim();
  return url ? fromUrl(url) : fromFile();
}

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { sentence } from "./sentence.ts";

export const MIN_LENGTH = 1;
export const MAX_LENGTH = 199;

export type Check = { ok: boolean; reason: string; length: number };

export function validate(text: string): Check {
  const length = text.length;
  if (text.trim().length === 0) return { ok: false, reason: "empty", length };
  if (/\s$/.test(text)) return { ok: false, reason: "trailing whitespace", length };
  if (length < MIN_LENGTH) return { ok: false, reason: "too short", length };
  if (length > MAX_LENGTH) return { ok: false, reason: "too long", length };
  return { ok: true, reason: "ok", length };
}

export function assertSentence(text: string): void {
  if (/\s$/.test(text)) throw new Error("sentence has trailing whitespace");
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(`sentence must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`);
  }
}

export async function main(): Promise<void> {
  const output = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  assertSentence(sentence);
  const check = validate(sentence);
  if (!check.ok) throw new Error(`invalid entry: ${check.reason}`);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${sentence}\n`, "utf8");
  console.log(`wrote ${output}`);
  console.log(`${check.length} characters`);
}

main();
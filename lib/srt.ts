export type Cue = { id: string; start: string; end: string; text: string };
const TIMING = /^(\d{2}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,.]\d{3})(?:.*)$/;
export function parseSrt(input: string): Cue[] {
 const normalized = input.replace(/^\uFEFF/, "").replace(/\r/g, "").trim();
 if (!normalized) return [];
 const cues: Cue[] = [];
 for (const block of normalized.split(/\n{2,}/)) {
  const lines = block.split("\n");
  const timeIndex = lines.findIndex(line => TIMING.test(line.trim()));
  if (timeIndex < 0) continue;
  const match = lines[timeIndex].trim().match(TIMING)!;
  cues.push({ id: timeIndex > 0 ? lines[0].trim() : String(cues.length + 1), start: match[1].replace(",", "."), end: match[2].replace(",", "."), text: lines.slice(timeIndex + 1).join("\n").trim() });
 }
 return cues;
}
export function serializeSrt(cues: Cue[]) { return cues.map((c, i) => (i + 1) + "\n" + c.start.replace(".", ",") + " --> " + c.end.replace(".", ",") + "\n" + c.text).join("\n\n") + "\n"; }

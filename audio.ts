// Downloads every entry's recording (`audioPath` in the newest data/scrape-*.json) byte for byte
// into data/audio/<entriesBaseId>.mp3. A file already there is skipped, so a rerun fetches only new
// entries; a link the site does not serve (404) is listed at the end.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import type { Entry } from "./types.ts";

const ORIGIN = "https://kanggesu.ntcri.gov.tw";
const DIR = "data/audio";
const scrapes = readdirSync("data").filter((name) => /^scrape-.*\.json$/.test(name)).sort();
const entries: Entry[] = JSON.parse(readFileSync(`data/${scrapes[scrapes.length - 1]}`, "utf8"));
mkdirSync(DIR, { recursive: true });

const jobs = entries.filter((entry) => entry.audioPath);
const missing: string[] = [];

async function fetchOne(entry: Entry) {
  const target = `${DIR}/${entry.entriesBaseId}.mp3`;
  if (existsSync(target)) return;
  const url = new URL(entry.audioPath, ORIGIN).href;
  const response = await fetch(url, { headers: { "User-Agent": "kanggesu-data scraper" } });
  if (response.status === 404) {
    missing.push(`${entry.entriesBaseId} ${url}`);
    return;
  }
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  writeFileSync(`${target}.part`, new Uint8Array(await response.arrayBuffer()));
  renameSync(`${target}.part`, target);
}

let next = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (next < jobs.length) await fetchOne(jobs[next++]);
  }),
);
console.log(`${jobs.length} entries with audio; ${missing.length} link(s) the site does not serve:`);
for (const line of missing.sort()) console.log(`  ${line}`);

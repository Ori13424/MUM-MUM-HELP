// Runs after `next build`. The static export writes each route's prefetch data as nested
// folders (out/mother/profile/__next.mother/profile.txt), but the browser asks for a flat,
// dot-joined name (__next.mother.profile.txt). Hosts that are not Next-aware answer 404.
// This writes the flat copy beside each nested one so any plain file host serves them.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "out");
let copied = 0;

function flatten(routeDir, segDir, prefix) {
  for (const name of readdirSync(segDir)) {
    const full = join(segDir, name);
    const flat = `${prefix}.${name}`;
    if (statSync(full).isDirectory()) {
      flatten(routeDir, full, flat);
    } else {
      const target = join(routeDir, flat);
      if (!existsSync(target)) {
        copyFileSync(full, target);
        copied += 1;
      }
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, full, name);
    else if (name !== "_next") walk(full);
  }
}

if (existsSync(OUT)) {
  walk(OUT);
  console.log(`flatten-prefetch: wrote ${copied} flat prefetch files`);
}

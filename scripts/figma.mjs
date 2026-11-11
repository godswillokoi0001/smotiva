#!/usr/bin/env node
/**
 * Tiny Figma REST helper for this project.
 *
 *   node scripts/figma.mjs tree [depth]        list pages / frames with ids + bounds
 *   node scripts/figma.mjs node <id> [depth]   print a node subtree
 *   node scripts/figma.mjs find <query>        search frame names
 *   node scripts/figma.mjs img <id...> [scale] export PNGs into .figma-cache/
 *
 * Reads FIGMA_FILE_KEY and FIGMA_TOKEN from .env.local (never printed).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => l && !l.startsWith("#") && l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
);

const TOKEN = env.FIGMA_TOKEN;
const KEY = env.FIGMA_FILE_KEY;
if (!TOKEN || !KEY) throw new Error("FIGMA_TOKEN / FIGMA_FILE_KEY missing from .env.local");

const api = async (path) => {
  const res = await fetch(`https://api.figma.com/v1${path}`, {
    headers: { "X-Figma-Token": TOKEN },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${path}\n${(await res.text()).slice(0, 400)}`);
  return res.json();
};

const fmt = (n) => `${Math.round(n.absoluteBoundingBox?.width ?? 0)}x${Math.round(n.absoluteBoundingBox?.height ?? 0)}`;

const hex = (paint) =>
  paint && paint.type === "SOLID" && paint.visible !== false
    ? "#" +
      [paint.color.r, paint.color.g, paint.color.b]
        .map((c) => Math.round(c * 255).toString(16).padStart(2, "0"))
        .join("") +
      (paint.opacity !== undefined && paint.opacity < 1 ? `@${paint.opacity.toFixed(2)}` : "")
    : (paint?.type ?? "-");

/** Compact layout spec: geometry, auto-layout, fills, and type styles. */
function spec(node, pad, out) {
  const b = node.absoluteBoundingBox ?? {};
  const bits = [`${pad}${node.type} "${node.name}" ${Math.round(b.width ?? 0)}x${Math.round(b.height ?? 0)}`];
  if (node.layoutMode && node.layoutMode !== "NONE") {
    bits.push(
      `${node.layoutMode.toLowerCase()} pad ${node.paddingTop ?? 0}/${node.paddingRight ?? 0}/${node.paddingBottom ?? 0}/${node.paddingLeft ?? 0} gap ${node.itemSpacing ?? 0}`,
    );
    if (node.primaryAxisAlignItems) bits.push(`align ${node.primaryAxisAlignItems}/${node.counterAxisAlignItems}`);
  }
  const fills = (node.fills ?? []).map(hex).filter((f) => f !== "-");
  if (fills.length && node.type !== "TEXT") bits.push(`fill ${fills.join(",")}`);
  if (node.cornerRadius) bits.push(`r${node.cornerRadius}`);
  if (node.strokes?.length) bits.push(`stroke ${node.strokes.map(hex).join(",")} w${node.strokeWeight}`);
  if (node.type === "TEXT") {
    const s = node.style ?? {};
    bits.push(`"${(node.characters ?? "").replace(/\s+/g, " ").slice(0, 64)}"`);
    bits.push(`${s.fontFamily} ${s.fontWeight} ${s.fontSize}px/${Math.round(s.lineHeightPx ?? 0)}px ls${(s.letterSpacing ?? 0).toFixed(2)} ${fills[0] ?? "-"}`);
  }
  out.push(bits.join(" | "));
  for (const c of node.children ?? []) spec(c, pad + "  ", out);
}

function walk(node, depth, maxDepth, out) {
  const pad = "  ".repeat(depth);
  out.push(`${pad}${node.type} "${node.name}" [${node.id}] ${fmt(node)}`);
  if (depth + 1 >= maxDepth) return;
  for (const child of node.children ?? []) walk(child, depth + 1, maxDepth, out);
}

const [, , cmd, ...args] = process.argv;

if (cmd === "tree") {
  const depth = Number(args[0] ?? 2);
  const file = await api(`/files/${KEY}?depth=${depth}`);
  const out = [`${file.name} — last modified ${file.lastModified}`];
  for (const page of file.document.children) walk(page, 0, depth, out);
  console.log(out.join("\n"));
} else if (cmd === "node") {
  const id = args[0].replace("-", ":");
  const depth = Number(args[1] ?? 6);
  const res = await api(`/files/${KEY}/nodes?ids=${encodeURIComponent(id)}&depth=${depth}`);
  for (const entry of Object.values(res.nodes)) {
    const out = [];
    walk(entry.document, 0, depth, out);
    console.log(out.join("\n"));
  }
} else if (cmd === "find") {
  const q = args.join(" ").toLowerCase();
  const file = await api(`/files/${KEY}?depth=4`);
  const hits = [];
  const search = (node, frame) => {
    const top = frame ?? (node.type === "FRAME" || node.type === "COMPONENT" ? node : null);
    if (node.name?.toLowerCase().includes(q)) {
      hits.push(`${node.type} "${node.name}" [${node.id}] ${fmt(node)}${top && top !== node ? `  (in "${top.name}" [${top.id}])` : ""}`);
    }
    for (const child of node.children ?? []) search(child, top);
  };
  for (const page of file.document.children) search(page, null);
  console.log(hits.join("\n") || "no matches");
} else if (cmd === "img") {
  const scale = /^\d/.test(args.at(-1)) ? Number(args.pop()) : 2;
  const ids = args.map((i) => i.replace("-", ":"));
  const { images } = await api(`/images/${KEY}?ids=${ids.map(encodeURIComponent).join(",")}&format=png&scale=${scale}`);
  mkdirSync(new URL("../.figma-cache", import.meta.url), { recursive: true });
  for (const [id, url] of Object.entries(images)) {
    if (!url) { console.log(`${id}: no image`); continue; }
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    const file = new URL(`../.figma-cache/${id.replace(/:/g, "-")}@${scale}x.png`, import.meta.url);
    writeFileSync(file, buf);
    console.log(`${id} -> ${file.pathname.split("/").pop()} (${Math.round(buf.length / 1024)} KB)`);
  }
} else if (cmd === "dump") {
  const file = await api(`/files/${KEY}?depth=${Number(args[0] ?? 6)}`);
  mkdirSync(new URL("../.figma-cache", import.meta.url), { recursive: true });
  writeFileSync(new URL("../.figma-cache/file.json", import.meta.url), JSON.stringify(file));
  console.log("saved .figma-cache/file.json");
} else if (cmd === "spec") {
  const id = args[0].replace("-", ":");
  const res = await api(`/files/${KEY}/nodes?ids=${encodeURIComponent(id)}&depth=8`);
  for (const entry of Object.values(res.nodes)) {
    const out = [];
    spec(entry.document, "", out);
    console.log(out.join("\n"));
  }
} else {
  console.log("usage: node scripts/figma.mjs <tree|node|find|spec|img> ...");
}

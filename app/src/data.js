// Read-only view of the repo, gathered by Vite at load time (no API yet: nothing here writes files).
import content from "../../content.json";
import { POSES } from "../../shared/character/driver.js";

const htmls = import.meta.glob("../../videos/*/*/index.html", { eager: true, query: "?raw", import: "default" });
const renders = import.meta.glob("../../videos/*/*/renders/*.mp4", { eager: true, query: "?url", import: "default" });
const voices = import.meta.glob("../../videos/*/*/voice.mp3", { eager: true, query: "?url", import: "default" });
const subtitles = import.meta.glob("../../videos/*/*/voice.json", { eager: true, import: "default" });

// "../../videos/01-distributed-db/02-search-engine/…" → "01-distributed-db/02-search-engine"
const clipId = (path) => path.match(/videos\/([^/]+\/[^/]+)\//)[1];
const byClip = (files, id) => Object.entries(files).filter(([p]) => clipId(p) === id);

export const { stages, categories, topics, schedule } = content;
export const categoryName = (n) => categories.find((c) => c.n === n)?.name ?? `หมวด ${n}`;

export const clips = Object.entries(htmls)
  .map(([path, html]) => {
    const id = clipId(path);
    const folder = `videos/${id}`;
    const topic = topics.find((t) => t.folder === folder);
    // the shortest file name is the delivery render (e.g. git-commands.mp4, not a dated draft)
    const [render] = byClip(renders, id).sort(([a], [b]) => a.length - b.length);
    return {
      id,
      folder,
      topic,
      title: topic?.title ?? id.split("/")[1],
      category: topic?.category ?? Number(id.slice(0, 2)),
      duration: Number(html.match(/data-composition-id="main"[^>]*?data-duration="([\d.]+)"/)?.[1] ?? 0),
      fps: Number(html.match(/data-fps="(\d+)"/)?.[1] ?? 30),
      outfit: html.match(/buildCharacter\(THREE, "(\w+)"\)/)?.[1],
      scenes: (html.match(/class="clip scene"/g) ?? []).length,
      // [start, end] of every scene; a scene's end is when all its text is on screen (cover candidates)
      sceneSpans: [...html.matchAll(/class="clip scene"[^>]*?data-start="([\d.]+)"[^>]*?data-duration="([\d.]+)"/g)].map(([, s, t]) => [+s, +s + +t]),
      render: render?.[1],
      voice: byClip(voices, id)[0]?.[1],
      subtitle: byClip(subtitles, id)[0]?.[1],
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

export const OUTFITS = ["uniform", "suit", "casual", "workshop", "hoodie", "overalls"];
export const POSE_NAMES = Object.keys(POSES);

// every folder in shared/backgrounds/ with a meta.json is a background: drop a folder in and it shows up
const bgMetas = import.meta.glob("../../shared/backgrounds/*/meta.json", { eager: true, import: "default" });
const bgImages = import.meta.glob("../../shared/backgrounds/*/*.svg", { eager: true, query: "?url", import: "default" });
const ORDER = ["grid-paper", "office", "chalkboard", "server-room", "night-desk", "library", "cafe", "city-night", "terminal-grid"];
const rank = (id) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length);

export const BACKGROUNDS = Object.entries(bgMetas)
  .map(([path, meta]) => ({ ...meta, image: bgImages[path.replace("meta.json", meta.file)] }))
  .sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));

export const formatTime = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

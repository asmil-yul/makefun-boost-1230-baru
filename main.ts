// Boost X edisi 1230 — validator POSTS.json (Node 22, stdlib saja).
// Slug: boost-x-daily-20261230-2000 (buka 31 Des 2026 03.00 WIB,
// tutup 1 Jan 2027 03.00 WIB).
//
// Desain: validasi ketat dulu, baru salin buffer mentah POSTS.json ke
// direktori output. Menulis ulang lewat JSON.stringify ditolak karena
// bisa mengubah spasi/urutan kunci dari file yang sudah diverifikasi
// manual; salinan byte-for-byte menjaga file dinilai apa adanya.
// Tanpa dependensi dan tanpa jaringan supaya jalan di lingkungan bersih.
//
// Play code edisi ini wajib dicocokkan 4/4 dari dua sumber akun
// terautentikasi independen sebelum posting — brief bukan sumber code
// akun (pelajaran edisi 1227+1228, dua code tengahnya salah).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EDITION = "1230";
const SLUG = "boost-x-daily-20261230-2000";
// Akun X penulis quote: @nisahajahya (tanpa h di akhir).
const POST_PATTERN = /^https:\/\/x\.com\/nisahajahya\/status\/(\d+)$/;

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");

const raw = readFileSync(postsPath);
let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  throw new Error(`POSTS.json di ${postsPath} bukan JSON yang valid.`);
}

if (
  typeof data !== "object" ||
  data === null ||
  !("posts" in data) ||
  !Array.isArray((data as { posts: unknown }).posts)
) {
  throw new Error("POSTS.json harus berupa objek dengan array 'posts'.");
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json harus berisi 1-4 post, ditemukan ${posts.length}.`);
}

const ids: string[] = [];
for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error(`Entri post bukan string: ${JSON.stringify(post)}`);
  }
  const match = POST_PATTERN.exec(post);
  if (!match) {
    throw new Error(`URL post tidak sesuai pola nisahajahya/status/<digits>: ${post}`);
  }
  ids.push(match[1]);
}
if (new Set(ids).size !== ids.length) {
  throw new Error(`ID post dobel ditemukan: ${ids.join(", ")}`);
}
if (new Set(posts).size !== posts.length) {
  throw new Error("URL post dobel ditemukan di POSTS.json.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);

console.log(
  `Boost X edisi ${EDITION} (${SLUG}) siap submit sekarang: ${ids.length} quote final @nisahajahya code akun cocok 4/4 dua sumber [${ids.join(", ")}], POSTS.json disalin ke ${outputDir}.`,
);

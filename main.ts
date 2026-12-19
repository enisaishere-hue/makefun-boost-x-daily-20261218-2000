// Boost-X daily carrier: prints the entry posts and a simple score estimate.
// Score rule from the brief: 2 points per repost/quote, 1 per like.
import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

function loadPosts(): string[] {
  try {
    const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
    const data = JSON.parse(raw) as PostsFile;
    return Array.isArray(data.posts) ? data.posts : [];
  } catch {
    return [];
  }
}

const posts = loadPosts();
const valid = posts.filter((u) => /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(u));
console.log(`Boost-X entry posts: ${valid.length} valid of ${posts.length} listed`);
for (const url of posts) console.log(`- ${url}`);
console.log("Score estimate needs live repost/quote/like counts from X.");

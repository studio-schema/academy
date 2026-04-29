/**
 * pnpm youtube-import <playlistId-or-channelHandle>
 *
 * Pulls items from YouTube Data API v3, writes a seed file at
 * src/content/youtube-seed.json. Once Supabase is connected this script can be
 * adapted to write into the `creators` + `creatorVideos` tables instead.
 *
 * Required env: YOUTUBE_API_KEY
 *
 * Examples:
 *   pnpm youtube-import PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf  # playlist
 *   pnpm youtube-import @anthropic-ai                        # channel handle
 */
import fs from "node:fs/promises";
import path from "node:path";

const API_KEY = process.env.YOUTUBE_API_KEY;
const OUT_PATH = path.resolve(process.cwd(), "src/content/youtube-seed.json");

interface SeedVideo {
  youtubeId: string;
  title: string;
  channel: string;
  channelId: string;
  publishedAt: string;
  thumbnailUrl: string;
  description: string;
}

async function api<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`YouTube API ${res.status}: ${text}`);
  }
  return (await res.json()) as T;
}

async function resolveChannelHandle(handle: string): Promise<string> {
  const clean = handle.replace(/^@/, "");
  const url = `https://www.googleapis.com/youtube/v3/channels?part=id,contentDetails&forHandle=${encodeURIComponent(clean)}&key=${API_KEY}`;
  const data = await api<{
    items?: { id: string; contentDetails: { relatedPlaylists: { uploads: string } } }[];
  }>(url);
  const item = data.items?.[0];
  if (!item) throw new Error(`Channel handle not found: ${handle}`);
  return item.contentDetails.relatedPlaylists.uploads;
}

async function fetchPlaylistItems(playlistId: string, limit = 50): Promise<SeedVideo[]> {
  const items: SeedVideo[] = [];
  let pageToken: string | undefined;
  while (items.length < limit) {
    const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
    url.searchParams.set("part", "snippet,contentDetails");
    url.searchParams.set("playlistId", playlistId);
    url.searchParams.set("maxResults", "50");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    url.searchParams.set("key", API_KEY!);

    const data = await api<{
      items: {
        snippet: {
          title: string;
          description: string;
          channelTitle: string;
          channelId: string;
          publishedAt: string;
          resourceId: { videoId: string };
          thumbnails?: { maxres?: { url: string }; high?: { url: string } };
        };
      }[];
      nextPageToken?: string;
    }>(url.toString());

    for (const v of data.items) {
      const s = v.snippet;
      items.push({
        youtubeId: s.resourceId.videoId,
        title: s.title,
        channel: s.channelTitle,
        channelId: s.channelId,
        publishedAt: s.publishedAt,
        thumbnailUrl:
          s.thumbnails?.maxres?.url ??
          s.thumbnails?.high?.url ??
          `https://i.ytimg.com/vi/${s.resourceId.videoId}/hqdefault.jpg`,
        description: s.description,
      });
      if (items.length >= limit) break;
    }
    if (!data.nextPageToken) break;
    pageToken = data.nextPageToken;
  }
  return items;
}

async function main() {
  if (!API_KEY) {
    console.error(
      "Missing YOUTUBE_API_KEY. Add it to .env.local then run:\n  YOUTUBE_API_KEY=... pnpm youtube-import <id>"
    );
    process.exit(1);
  }
  const arg = process.argv[2];
  if (!arg) {
    console.error("Usage: pnpm youtube-import <playlistId | @channelHandle>");
    process.exit(1);
  }

  let playlistId = arg;
  if (arg.startsWith("@")) {
    console.log(`▸ resolving channel handle ${arg}…`);
    playlistId = await resolveChannelHandle(arg);
    console.log(`  uploads playlist: ${playlistId}`);
  }

  console.log(`▸ fetching playlist items…`);
  const videos = await fetchPlaylistItems(playlistId, 50);

  await fs.mkdir(path.dirname(OUT_PATH), { recursive: true });
  await fs.writeFile(
    OUT_PATH,
    JSON.stringify({ source: arg, fetchedAt: new Date().toISOString(), videos }, null, 2)
  );
  console.log(`✓ wrote ${videos.length} videos → ${OUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

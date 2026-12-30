import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export type OgImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

/** Our own hosts: live, staging and dev all serve the same public/ folder. */
const OWN_HOST = /^https:\/\/(?:[a-z]+\.)?providenceauto\.co\.uk(?=\/)/;

/** Remote images we use at their original size, measured by hand. */
const REMOTE_SIZES: Record<string, { width: number; height: number }> = {
  "https://upload.wikimedia.org/wikipedia/commons/4/49/Ferrari_Luce.jpg": {
    width: 2485,
    height: 1726,
  },
};

const sizes = new Map<string, Promise<{ width?: number; height?: number }>>();

/** The file under public/ an image URL points at, or null for a remote one. */
function publicPath(url: string): string | null {
  const local = url.startsWith("/")
    ? url
    : OWN_HOST.test(url)
      ? url.replace(OWN_HOST, "")
      : null;
  if (!local) return null;
  const file = path.join(
    process.cwd(),
    "public",
    decodeURIComponent(local.split(/[?#]/)[0]),
  );
  // Never step outside public/, whatever the stored URL says.
  return file.startsWith(path.join(process.cwd(), "public") + path.sep)
    ? file
    : null;
}

async function measure(file: string) {
  try {
    const { width, height } = await sharp(await readFile(file)).metadata();
    return { width, height };
  } catch {
    return {};
  }
}

/**
 * An Open Graph image with its real width and height declared
 * (seo-page-rules.md T-05). A preview without them can render blank the first
 * time a link is shared, because the network has not fetched the file yet.
 *
 * Sizes are read from the file under public/, so a new hero needs no second
 * entry anywhere. An Unsplash photo is asked for at 1200×630 instead, which
 * makes its size known. Any other remote image is passed through unsized:
 * better no size than a wrong one.
 */
export async function ogImage(url: string, alt: string): Promise<OgImage> {
  if (url.startsWith("https://images.unsplash.com/")) {
    const sized = new URL(url);
    for (const [key, value] of [
      ["w", "1200"],
      ["h", "630"],
      ["fit", "crop"],
    ]) {
      sized.searchParams.set(key, value);
    }
    return { url: sized.toString(), alt, width: 1200, height: 630 };
  }

  const file = publicPath(url);
  if (!file) return { url, alt, ...REMOTE_SIZES[url] };
  let size = sizes.get(file);
  if (!size) {
    size = measure(file);
    sizes.set(file, size);
  }
  return { url, alt, ...(await size) };
}

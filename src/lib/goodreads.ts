export interface GoodreadsBook {
  title: string;
  author: string;
  cover: string | null;
  rating: number | null; // null = unrated, 1–5 = star rating
  dateRead: string | null;
}

const USER_ID = '152472734';

const SHELF_URLS: Record<'currentlyReading' | 'recentlyRead', string> = {
  currentlyReading: `https://www.goodreads.com/review/list_rss/${USER_ID}?shelf=currently-reading`,
  recentlyRead:     `https://www.goodreads.com/review/list_rss/${USER_ID}?shelf=read&sort=date_read&per_page=10`,
};

/** Extract inner text of the first matching XML tag (handles CDATA). */
function extractTag(xml: string, tag: string): string {
  const re = new RegExp(
    `<${tag}(?:\\s[^>]*)?>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([\\s\\S]*?))<\\/${tag}>`,
    'i'
  );
  const m = xml.match(re);
  if (!m) return '';
  return (m[1] ?? m[2] ?? '').trim();
}

function parseItems(xml: string): GoodreadsBook[] {
  const items = xml.match(/<item>([\s\S]*?)<\/item>/g) ?? [];
  return items.map((item) => {
    const title  = extractTag(item, 'title');
    const author = extractTag(item, 'author_name');

    const coverLarge  = extractTag(item, 'book_large_image_url');
    const coverMedium = extractTag(item, 'book_medium_image_url');
    const rawCover    = coverLarge || coverMedium || '';

    const ratingRaw = extractTag(item, 'user_rating');
    const ratingNum = ratingRaw ? parseInt(ratingRaw, 10) : 0;

    const dateRead = extractTag(item, 'user_read_at') || null;

    return {
      title,
      author,
      // Goodreads returns a placeholder image URL when no cover exists
      cover:     rawCover && !rawCover.includes('nophoto') ? rawCover : null,
      rating:    ratingNum > 0 ? ratingNum : null,
      dateRead,
    };
  });
}

export async function fetchGoodreadsShelf(
  shelf: 'currentlyReading' | 'recentlyRead'
): Promise<GoodreadsBook[]> {
  try {
    const res = await fetch(SHELF_URLS[shelf], {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; portfolio-bookshelf/1.0)',
        'Accept':     'application/rss+xml, application/xml, text/xml',
      },
      // ISR: cache this response and revalidate at most once per hour
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseItems(xml);
  } catch {
    return [];
  }
}

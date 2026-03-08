// Server component — no 'use client'. Fetches Goodreads RSS at build/ISR time.
import { FadeIn } from './FadeIn';
import { fetchGoodreadsShelf, type GoodreadsBook } from '@/lib/goodreads';
import { portfolio } from '../../portfolio.config';

// ── Stars ──────────────────────────────────────────────────────────────
function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`w-3.5 h-3.5 ${
            i < rating
              ? 'text-amber-400 dark:text-amber-300'
              : 'text-zinc-200 dark:text-zinc-700'
          }`}
        >
          <path
            fillRule="evenodd"
            d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
            clipRule="evenodd"
          />
        </svg>
      ))}
    </div>
  );
}

// ── Cover placeholder ──────────────────────────────────────────────────
function CoverPlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-zinc-100 dark:bg-zinc-800/80">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-8 h-8 text-zinc-300 dark:text-zinc-600"
        aria-hidden="true"
      >
        <path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.875V4.533zM12.75 20.625A8.214 8.214 0 0118 18.75c.966 0 1.89.166 2.75.47a.75.75 0 001-.708V4.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.092z" />
      </svg>
    </div>
  );
}

// ── Reading-now badge ──────────────────────────────────────────────────
function ReadingBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-600/90 text-white backdrop-blur-sm">
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
      </span>
      Reading
    </span>
  );
}

// ── Date formatter ─────────────────────────────────────────────────────
function formatDate(raw: string): string {
  try {
    const d = new Date(raw);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  } catch {
    return '';
  }
}

// ── Single book card ───────────────────────────────────────────────────
function BookCard({
  book,
  showBadge = false,
}: {
  book: GoodreadsBook;
  showBadge?: boolean;
}) {
  return (
    <div className="flex flex-col group">
      {/* Cover */}
      <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden shadow-md
                      ring-1 ring-zinc-200 dark:ring-zinc-700/50
                      bg-zinc-100 dark:bg-zinc-800/80
                      transition-transform duration-300 group-hover:scale-[1.03] group-hover:shadow-lg">
        {book.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <CoverPlaceholder />
        )}
        {showBadge && (
          <div className="absolute top-2 left-2">
            <ReadingBadge />
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="mt-3 space-y-1">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-snug line-clamp-2">
          {book.title}
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
          {book.author}
        </p>
        {book.rating != null && <Stars rating={book.rating} />}
        {book.dateRead && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            {formatDate(book.dateRead)}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Row label ──────────────────────────────────────────────────────────
function RowLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-6">
      {children}
    </h3>
  );
}

// ── Main section (async server component) ─────────────────────────────
export async function Bookshelf() {
  const [fetchedCurrent, fetchedRecent] = await Promise.all([
    fetchGoodreadsShelf('currentlyReading'),
    fetchGoodreadsShelf('recentlyRead'),
  ]);

  const { bookshelf } = portfolio;

  const currentBooks: GoodreadsBook[] =
    fetchedCurrent.length > 0
      ? fetchedCurrent.slice(0, 2)
      : (bookshelf.fallbackCurrentlyReading as GoodreadsBook[]);

  const recentBooks: GoodreadsBook[] =
    fetchedRecent.length > 0
      ? fetchedRecent.slice(0, 5)
      : (bookshelf.fallbackRecentlyRead as GoodreadsBook[]);

  const hasBooks = currentBooks.length > 0 || recentBooks.length > 0;

  return (
    <section id="bookshelf">
      <div className="section">
        <FadeIn className="text-center mb-14">
          <p className="section-label">On My Bookshelf</p>
          <h2 className="section-heading">
            What I&apos;m <span className="gradient-text">Reading</span>
          </h2>
          <p className="section-sub mx-auto">
            A window into what I&apos;m learning and exploring beyond the desk.
          </p>
        </FadeIn>

        {!hasBooks && (
          <p className="text-center text-sm text-zinc-400 dark:text-zinc-600">
            Check back soon — shelves are being stocked.
          </p>
        )}

        {/* Currently Reading */}
        {currentBooks.length > 0 && (
          <FadeIn className="mb-12">
            <RowLabel>Currently Reading</RowLabel>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 max-w-5xl">
              {currentBooks.map((book, i) => (
                <FadeIn key={`current-${i}`} delay={i * 80}>
                  <BookCard book={book} showBadge />
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        )}

        {/* Recently Finished */}
        {recentBooks.length > 0 && (
          <FadeIn delay={80}>
            <RowLabel>Recently Finished</RowLabel>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 max-w-5xl">
              {recentBooks.map((book, i) => (
                <FadeIn key={`recent-${i}`} delay={i * 60}>
                  <BookCard book={book} />
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}

// ── Suspense skeleton (shown while streaming) ─────────────────────────
export function BookshelfSkeleton() {
  return (
    <section id="bookshelf">
      <div className="section">
        <div className="text-center mb-14 space-y-3">
          <div className="h-3 w-32 bg-zinc-200 dark:bg-zinc-700 rounded-full mx-auto animate-pulse" />
          <div className="h-8 w-64 bg-zinc-200 dark:bg-zinc-700 rounded-full mx-auto animate-pulse" />
          <div className="h-3 w-80 bg-zinc-200 dark:bg-zinc-700 rounded-full mx-auto animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 max-w-5xl">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="aspect-[2/3] w-full rounded-xl bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
              <div className="h-3 w-3/4 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
              <div className="h-2 w-1/2 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

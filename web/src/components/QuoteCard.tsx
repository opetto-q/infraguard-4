import type { Quote } from "../types/quote.interface.js";
import type { Category } from "../types/category.interface.js";

// Types

interface QuoteCardProps {
  quote: Quote | null;
  categories: Category[];
  categoryId?: number;
  loading: boolean;
  error: string;
  onCategoryChange: (categoryId?: number) => void;
  onRandom: () => void;
}

// QuoteCard Component

function QuoteCard({
  quote,
  categories,
  categoryId,
  loading,
  error,
  onCategoryChange,
  onRandom,
}: QuoteCardProps) {
  const quoteCategoryName = categories.find(
    (category) => category.id === quote?.categoryId
  )?.name;

  return (
    <main className="page">
      <article className="card">
        <header className="card-header">
          <span className="brand">Quotes</span>

          <label className="select-wrap">
            <span className="visually-hidden">Category</span>

            <select
              value={categoryId ?? ""}
              onChange={(e) =>
                onCategoryChange(
                  e.target.value === "" ? undefined : Number(e.target.value)
                )
              }>
              <option value="">All categories</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
        </header>

        <p className="strip">A small collection of words worth keeping</p>

        <section className="content" aria-live="polite">
          <div className="intro">
            <h1>Quote of the day</h1>

            {quoteCategoryName && <p className="meta">{quoteCategoryName}</p>}
          </div>

          <div className="body">
            {loading ? (
              <p className="status">Loading…</p>
            ) : error ? (
              <p className="status">{error}</p>
            ) : quote ? (
              <>
                <blockquote className="quote">{quote.quote}</blockquote>
                <p className="author">{quote.author}</p>
              </>
            ) : null}
          </div>
        </section>

        <footer className="card-footer">
          <button
            className="footer-action"
            onClick={onRandom}
            disabled={loading}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <path d="M16 3h5v5" />
              <path d="M4 20 21 3" />
              <path d="M21 16v5h-5" />
              <path d="m15 15 6 6" />
              <path d="M4 4l5 5" />
            </svg>
            Random quote
          </button>

          <a className="footer-action" href="#/add">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Add quote
          </a>
        </footer>
      </article>
    </main>
  );
}

export default QuoteCard;

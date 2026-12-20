// Required External Modules

import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { findCategories } from "../services/category.service.js";
import { createQuote } from "../services/quote.service.js";

import type { Category } from "../types/category.interface.js";

// Types

type Status =
  | { type: "idle" }
  | { type: "success" }
  | { type: "error"; message: string };

// AddQuoteForm Component

function AddQuoteForm() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  //  Fetch Categories

  useEffect(() => {
    let cancelled = false;

    findCategories()
      .then((data) => {
        if (!cancelled) setCategories(data);
      })
      .catch((error) => {
        if (cancelled) return;

        setStatus({
          type: "error",
          message:
            error instanceof Error ? error.message : "Something went wrong",
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Form Handlers

  const onChange =
    (setter: (value: string) => void) =>
    (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      setter(e.target.value);
      setStatus({ type: "idle" });
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!quote.trim() || !author.trim()) {
      setStatus({ type: "error", message: "Quote and author can't be empty" });
      return;
    }

    try {
      setSubmitting(true);
      setStatus({ type: "idle" });

      await createQuote({
        quote: quote.trim(),
        author: author.trim(),
        categoryId: Number(categoryId),
      });

      setQuote("");
      setAuthor("");
      setStatus({ type: "success" });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Component UI

  return (
    <main className="page">
      <article className="card">
        <header className="card-header">
          <a className="brand" href="#/">
            Quotes
          </a>
        </header>

        <p className="strip">A small collection of words worth keeping</p>

        <section className="content">
          <div className="intro">
            <h1>Add a quote</h1>
          </div>

          <div className="body">
            <form id="quote-form" className="form" onSubmit={handleSubmit}>
              <label className="field">
                <span>Quote</span>
                <textarea
                  value={quote}
                  onChange={onChange(setQuote)}
                  rows={5}
                  placeholder="Write the words here"
                  required
                />
              </label>

              <label className="field">
                <span>Author</span>
                <input
                  type="text"
                  value={author}
                  onChange={onChange(setAuthor)}
                  placeholder="Who said it"
                  required
                />
              </label>

              <label className="field">
                <span>Category</span>
                <select
                  value={categoryId}
                  onChange={onChange(setCategoryId)}
                  required>
                  <option value="" disabled>
                    Choose a category
                  </option>

                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>

              <p
                className={`form-status ${
                  status.type === "error" ? "is-error" : ""
                }`}
                role="status"
                aria-live="polite">
                {status.type === "success" && "Quote added."}
                {status.type === "error" && status.message}
              </p>
            </form>
          </div>
        </section>

        <footer className="card-footer">
          <a className="footer-action" href="#/">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back
          </a>

          <button
            className="footer-action"
            type="submit"
            form="quote-form"
            disabled={submitting}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <path d="M5 12.5 10 17.5 19 7" />
            </svg>
            {submitting ? "Saving…" : "Add quote"}
          </button>
        </footer>
      </article>
    </main>
  );
}

export default AddQuoteForm;

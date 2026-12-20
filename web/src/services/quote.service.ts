import type { Quote, BaseQuote } from "../types/quote.interface.js";

const API_URL = "/api/quote";
const REQUEST_TIMEOUT = 5000; // 5s

const request = async (url: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
    });

    if (!response.ok) {
      throw new Error("quotes are unavailable right now");
    }

    return response;
  } catch {
    throw new Error("quotes are unavailable right now");
  }
};

// Read random
export const findRandomQuote = async (): Promise<Quote> => {
  const response = await request(API_URL);

  return response.json();
};

// Read all
export const findQuotes = async (): Promise<Quote[]> => {
  const response = await request(`${API_URL}/all`);

  return response.json();
};

// Read by ID
export const findQuoteById = async (id: number): Promise<Quote> => {
  const response = await request(`${API_URL}/${id}`);

  return response.json();
};

// Read by category
export const findQuotesByCategory = async (
  categoryId: number
): Promise<Quote[]> => {
  const response = await request(`${API_URL}/category/${categoryId}`);

  return response.json();
};

// Create
export const createQuote = async (input: BaseQuote): Promise<Quote> => {
  const response = await request(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  return response.json();
};

// Update
export const updateQuote = async (
  id: number,
  input: BaseQuote
): Promise<Quote> => {
  const response = await request(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  return response.json();
};

// Delete
export const removeQuote = async (id: number): Promise<Quote> => {
  const response = await request(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return response.json();
};

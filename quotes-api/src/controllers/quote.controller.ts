import type { Request, Response } from "express";
import * as QuoteService from "../services/quote.service.js";

// GET /quote
export const findRandomQuote = async (req: Request, res: Response) => {
  const quote = await QuoteService.findRandomQuote();

  return res.status(200).json(quote);
};

// GET /quote/all
export const findQuotes = async (req: Request, res: Response) => {
  const quotes = await QuoteService.findQuotes();

  return res.status(200).json(quotes);
};

// GET /quote/:id
export const findQuoteById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const quote = await QuoteService.findQuoteById(id);

  return res.status(200).json(quote);
};

// GET /quote/category/:categoryId
export const findQuotesByCategory = async (req: Request, res: Response) => {
  const categoryId = Number(req.params.categoryId);

  const quotes = await QuoteService.findQuotesByCategory(categoryId);

  return res.status(200).json(quotes);
};

// POST /quote
export const createQuote = async (req: Request, res: Response) => {
  const quote = await QuoteService.createQuote(req.body);

  return res.status(201).json(quote);
};

// PUT /quote/:id
export const updateQuote = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const quote = await QuoteService.updateQuote(id, req.body);

  return res.status(200).json(quote);
};

// DELETE /quote/:id
export const removeQuote = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const quote = await QuoteService.removeQuote(id);

  return res.status(200).json(quote);
};

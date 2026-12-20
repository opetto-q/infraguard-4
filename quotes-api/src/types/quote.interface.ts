export interface BaseQuote {
  quote: string;
  author: string;
  categoryId: number;
}

export interface Quote extends BaseQuote {
  id: number;
  createdAt: Date;
}

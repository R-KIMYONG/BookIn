import { RankedBook } from '../recommend/toRailBooks';

export {};
export type MatchBookType = {
  item_id: string;
  isbn13: string;
  title: string;
  author: string;
  thumbnail_url: string;
  category_id: number;
  category_name: string;
  similarity: number;
};

export type ReaderType = {
  readerType: string;
  moodTags: string[];
  searchQuery: string;
  reason: string;
  alpha: string;
  categories: string[];
};

export type DiggingResultType = { reader: ReaderType; DiggingBookList: DiggingBook[] };

export type DiggingBook = RankedBook & { categoryName: string | null };

export type DiggingReader = {
  readerType: string;
  moodTags: string[];
  searchQuery: string;
  reason: string;
  alpha: string;
  categories: string[];
};

export type DiggingDaily = {
  date: string;
  answers?: string[];
  reader: DiggingReader;
  books: DiggingBook[];
};

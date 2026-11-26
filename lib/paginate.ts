import type { Book } from "./types";
import { estimateDifficulty, readingMinutes, wordCount } from "./difficulty";

export const WORDS_PER_PAGE = 130;

export interface Page {
  chapter: number;
  chapterTitle: string;
  paragraphs: string[];
}

/** Split a book into pages of roughly WORDS_PER_PAGE words, never mixing chapters. */
export function paginate(book: Book): Page[] {
  const pages: Page[] = [];
  book.chapters.forEach((ch, ci) => {
    let current: string[] = [];
    let count = 0;
    for (const para of ch.text.split(/\n\s*\n/)) {
      const n = para.trim().split(/\s+/).length;
      if (count > 0 && count + n > WORDS_PER_PAGE * 1.25) {
        pages.push({ chapter: ci, chapterTitle: ch.title, paragraphs: current });
        current = [];
        count = 0;
      }
      current.push(para.trim());
      count += n;
    }
    if (current.length) pages.push({ chapter: ci, chapterTitle: ch.title, paragraphs: current });
  });
  return pages;
}

export function bookStats(book: Book) {
  const text = book.chapters.map((c) => c.text).join("\n\n");
  const words = wordCount(text);
  const diff = estimateDifficulty(text, book.language);
  return { words, minutes: readingMinutes(words), diff, pages: paginate(book).length };
}

export function lengthCategory(words: number): "short" | "medium" | "long" {
  return words < 200 ? "short" : words < 600 ? "medium" : "long";
}

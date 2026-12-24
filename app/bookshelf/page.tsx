import type { Metadata } from "next";
import { BookshelfView } from "@/components/p5r/BookshelfView/BookshelfView";
import { readBooksLive } from "@/lib/books";

export const metadata: Metadata = {
  title: "Bookshelf — SIGHTLESS",
};

export default async function BookshelfPage() {
  const books = await readBooksLive();
  return <BookshelfView initialBooks={books} />;
}

import type { Metadata } from "next";
import { BookshelfManage } from "@/components/p5r/BookshelfManage/BookshelfManage";
import {
  isAdminKeyRequired,
  isGitHubStorageConfigured,
  readBooksLive,
} from "@/lib/books";

export const metadata: Metadata = {
  title: "Bookshelf Manager — SIGHTLESS",
  robots: { index: false, follow: false },
};

export default async function BookshelfManagePage() {
  const books = await readBooksLive();
  return (
    <BookshelfManage
      initialBooks={books}
      storageMode={isGitHubStorageConfigured() ? "github" : "local"}
      authRequired={isAdminKeyRequired()}
    />
  );
}

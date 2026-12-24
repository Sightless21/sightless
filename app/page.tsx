import { HomeView } from "@/components/p5r/HomeView/HomeView";
import { getAllPosts } from "@/lib/blog";
import { readBooksLive } from "@/lib/books";

export default async function HomePage() {
  const posts = getAllPosts();
  const books = await readBooksLive();
  const readingBooks = books.filter((book) => book.status === "reading");
  const finishedBookCount = books.filter((book) => book.status === "finished").length;

  return (
    <HomeView
      latestPost={posts[0] ?? null}
      readingBooks={readingBooks}
      postCount={posts.length}
      finishedBookCount={finishedBookCount}
    />
  );
}

import type { Metadata } from "next";
import { BlogListView } from "@/components/p5r/BlogListView/BlogListView";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Dev Blog — SIGHTLESS",
};

export default function BlogPage() {
  const posts = getAllPosts();
  return <BlogListView posts={posts} />;
}

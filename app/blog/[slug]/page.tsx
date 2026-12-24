import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "@/components/p5r/BlogPost/BlogPost.module.css";
import { MarkdownBody } from "@/components/p5r/BlogPost/MarkdownBody";
import { P5RArrow, P5RStar } from "@/components/p5r/P5RShapes";
import { P5RLink } from "@/components/p5r/P5RTransition/P5RTransition";
import ui from "@/components/p5r/ui.module.css";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: post ? `${post.title} — SIGHTLESS Blog` : "Post Not Found — SIGHTLESS",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.draft) {
    notFound();
  }

  const allPosts = getAllPosts();
  const currentIdx = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIdx >= 0 && currentIdx < allPosts.length - 1 ? allPosts[currentIdx + 1] : null;
  const nextPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <P5RLink
          href="/blog"
          stampLabel="DEV BLOG"
          stampSub="FIELD DISPATCH"
          className={`${ui.btn} ${ui.btnPaper} ${ui.btnSm}`}
        >
          <span>← Back to Blog</span>
        </P5RLink>
      </div>

      <article className={styles.articleShell}>
        <header className={styles.header}>
          <div className={styles.metaRow}>
            <span className={ui.badge}>
              <span>
                <P5RStar size={11} />
                {post.category}
              </span>
            </span>
            <span className={styles.dateMeta}>
              {post.date} · {post.readTime}
            </span>
          </div>

          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>

          <div className={styles.tags}>
            {post.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <MarkdownBody source={post.content} />

        <nav aria-label="Adjacent posts" className={styles.adjacent}>
          {prevPost ? (
            <P5RLink
              href={`/blog/${prevPost.slug}`}
              stampLabel="READING"
              stampSub={prevPost.category.toUpperCase()}
              className={`${ui.btn} ${ui.btnInk} ${ui.btnSm}`}
            >
              <span>← {prevPost.title}</span>
            </P5RLink>
          ) : (
            <span />
          )}

          {nextPost ? (
            <P5RLink
              href={`/blog/${nextPost.slug}`}
              stampLabel="READING"
              stampSub={nextPost.category.toUpperCase()}
              className={`${ui.btn} ${ui.btnBlue} ${ui.btnSm}`}
            >
              <span>
                {nextPost.title}
                <P5RArrow size={15} />
              </span>
            </P5RLink>
          ) : null}
        </nav>
      </article>
    </div>
  );
}

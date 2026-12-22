import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Snowflake } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

const BLOG_DESCRIPTION =
  "Technical notes and guides by Deekshith M on full-stack web development, cloud deployments with Docker & AWS EC2, PostgreSQL, and AI integrations.";

export const metadata: Metadata = {
  title: "Blog & Notes",
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    url: "/blog",
    title: "Blog & Notes | Deekshith M",
    description: BLOG_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Notes | Deekshith M",
    description: BLOG_DESCRIPTION,
  },
};

export default function BlogPage() {
  return (
    <div className="bg-transparent pt-24 sm:pt-28 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Back Home Link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft
              className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400"
              aria-hidden="true"
            />
            <span>Back home</span>
          </Link>
        </div>

        {/* Header */}
        <header className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/15 text-xs font-mono text-slate-700 dark:text-zinc-300 mb-4">
            <Snowflake
              className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
              aria-hidden="true"
            />
            <span>Technical Writing</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5">
            Blog &amp; Notes
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            Short technical notes on full-stack development, cloud deployments,
            and things I&apos;m building.
          </p>
        </header>

        {/* Vertical Stack of Posts */}
        <div className="flex flex-col gap-5">
          {blogPosts.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 hover:border-slate-300 dark:hover:border-white/25 transition-all duration-200 shadow-sm dark:shadow-none"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400 mb-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock
                      className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
                      aria-hidden="true"
                    />
                    <span>
                      {post.date} · {post.readTime}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-slate-700 dark:text-zinc-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                    <span>Read note</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-200 transition-colors mb-2">
                  {post.title}
                </h2>

                <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {post.summary}
                </p>

                <ul
                  aria-label={`${post.title} topics`}
                  className="flex flex-wrap gap-1.5"
                >
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, Snowflake } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="bg-transparent pt-24 sm:pt-28 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <section className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-8 text-center shadow-sm dark:shadow-none">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Note Not Found
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-400 mb-6">
              The note you&apos;re looking for doesn&apos;t exist or may have
              been moved.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-[#060608] text-xs font-semibold hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Blog &amp; Notes</span>
            </Link>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-transparent pt-24 sm:pt-28 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Blog &amp; Notes</span>
          </Link>

          <Link
            to="/"
            className="text-xs font-mono text-slate-500 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Home
          </Link>
        </div>

        {/* Article Card */}
        <article className="rounded-2xl bg-white/75 dark:bg-zinc-950/65 backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-none">
          <header className="pb-6 border-b border-slate-200/80 dark:border-white/10 mb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-zinc-400 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Snowflake
                  className="w-3.5 h-3.5 text-sky-500 dark:text-sky-200"
                  aria-hidden="true"
                />
                <span>Note</span>
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {post.date} · {post.readTime}
                </span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
              {post.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed mb-4">
              {post.summary}
            </p>

            <ul className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-mono text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          {/* Article Body */}
          <div className="space-y-7">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm sm:text-[15px] text-slate-700 dark:text-zinc-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.code && (
                  <pre className="overflow-x-auto rounded-xl bg-slate-900 dark:bg-black/70 border border-slate-800 dark:border-white/10 p-4 text-xs font-mono text-slate-100 leading-relaxed">
                    <code>{section.code}</code>
                  </pre>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

import { useState } from "react";

type ArticleShareProps = {
  title: string;
  summary?: string;
};

export default function ArticleShare({ title, summary = "" }: ArticleShareProps) {
  const [copied, setCopied] = useState(false);
  const articleUrl = typeof window === "undefined" ? "" : window.location.href;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`;

  const copyArticleLink = async () => {
    if (!articleUrl) return;

    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const shareArticle = async () => {
    if (!navigator.share || !articleUrl) return;

    await navigator.share({
      title,
      text: summary,
      url: articleUrl,
    });
  };

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/40 pt-5 dark:border-white/10">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-text/55">Share article</span>
      <a
        href={linkedInUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Share this article on LinkedIn"
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a66c2] px-3 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#084d93]"
      >
        <span aria-hidden="true">in</span>
        LinkedIn
      </a>
      <button
        type="button"
        onClick={copyArticleLink}
        className="inline-flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-primary/10"
      >
        <span aria-hidden="true">{copied ? "✓" : "🔗"}</span>
        {copied ? "Copied" : "Copy link"}
      </button>
      {typeof navigator !== "undefined" && "share" in navigator && (
        <button
          type="button"
          onClick={shareArticle}
          className="inline-flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-primary/10"
        >
          <span aria-hidden="true">↗</span>
          Share
        </button>
      )}
    </div>
  );
}

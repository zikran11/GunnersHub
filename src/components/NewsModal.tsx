import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { NewsArticle } from '../data/newsData';
import { ResilientImage } from './ResilientImage';
import { EditorialMotifCover } from './EditorialMotifCover';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function NewsModal({ article, onClose }: NewsModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152E]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      onClick={onClose}
    >
      <article
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup artikel"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#09152E]/80 text-white backdrop-blur-xs transition-colors hover:bg-[#EF0107] focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#09152E]">
          {article.image ? (
            <ResilientImage
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
              fallbackTitle={article.title}
            />
          ) : (
            <EditorialMotifCover title={article.title} />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-semibold text-[#EF0107]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author}</span>
          </div>

          <h2
            id="news-modal-title"
            className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#09152E]"
          >
            {article.title}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
            {article.contentParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex justify-end border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#09152E] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#122244]"
            >
              Kembali ke Berita
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

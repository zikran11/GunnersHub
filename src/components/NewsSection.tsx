import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/newsData';
import { ResilientImage } from './ResilientImage';
import { EditorialMotifCover } from './EditorialMotifCover';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

interface NewsSectionProps {
  onSelectArticle: (article: NewsArticle) => void;
}

export function NewsSection({ onSelectArticle }: NewsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [featured, ...restArticles] = NEWS_ARTICLES;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.news-header',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.news-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.news-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="news" className="bg-[#F5F5F5] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="news-header flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2.5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#EF0107]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#EF0107] uppercase">
                Editorial &amp; Dispatches
              </span>
            </div>
            <h2
              className="font-display text-[#09152E] uppercase"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.85rem)',
                lineHeight: 1.05,
                fontWeight: 800,
                textWrap: 'balance',
              }}
            >
              Latest News &amp; Updates
            </h2>
          </div>

          <p className="max-w-md text-sm text-slate-600">
            Rangkuman kabar tim, ulasan taktik pra-laga, hingga liputan kegiatan
            komunitas Gooners di Indonesia.
          </p>
        </div>

        {/* Asymmetric Editorial News Grid */}
        <div className="news-grid mt-10 grid gap-6 lg:grid-cols-3">
          {/* Featured Lead Story */}
          {featured && (
            <article className="news-card group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-2 lg:grid lg:grid-cols-12">
              <div className="aspect-[4/3] overflow-hidden bg-[#09152E] lg:col-span-6 lg:aspect-auto lg:h-full">
                {featured.image ? (
                  <ResilientImage
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={featured.category}
                  />
                ) : (
                  <EditorialMotifCover title={featured.title} />
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-[#EF0107]">
                      {featured.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{featured.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.readTime}</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl leading-tight font-bold text-[#09152E] sm:text-3xl">
                    {featured.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    {featured.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(featured)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#EF0107] whitespace-nowrap transition-colors hover:text-[#09152E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF0107]"
                  >
                    Read More
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Secondary News Cards */}
          {restArticles.map((article) => (
            <article
              key={article.id}
              className="news-card group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#09152E]">
                {article.image ? (
                  <ResilientImage
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={article.category}
                  />
                ) : (
                  <EditorialMotifCover title={article.title} />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-[#EF0107]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.publishedAt}</span>
                  </div>

                  <h3 className="font-display mt-2.5 text-xl leading-snug font-bold text-[#09152E]">
                    {article.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">{article.readTime}</span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#EF0107] whitespace-nowrap transition-colors hover:text-[#09152E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF0107]"
                  >
                    Read More
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

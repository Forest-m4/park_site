import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { newsApi, type NewsItem } from '@/entities/news';
import { PageContainer } from '@/shared/ui/page-container';

export function NewsDetailsPage() {
  const { slug } = useParams();

  if (!slug) return null;

  return <NewsDetailsContent key={slug} slug={slug} />;
}

interface NewsDetailsContentProps {
  slug: string;
}

function NewsDetailsContent({ slug }: NewsDetailsContentProps) {
  const [item, setItem] = useState<NewsItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    newsApi
      .getBySlug(slug, controller.signal)
      .then(setItem)
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return;
        setError('Новость не найдена.');
      });

    return () => controller.abort();
  }, [slug]);

  return (
    <PageContainer>
      <Link className="text-sm font-medium text-park-700" to="/news">← Все новости</Link>
      {error && <p className="mt-8 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
      {!error && !item && <p className="mt-8 text-slate-500">Загружаем новость…</p>}
      {item && (
        <article className="mt-8 max-w-3xl">
          <time className="text-sm text-slate-500" dateTime={item.publishedAt}>
            {new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' }).format(new Date(item.publishedAt))}
          </time>
          <h1 className="mt-3 text-4xl font-bold text-park-900">{item.title}</h1>
          <p className="mt-8 whitespace-pre-line text-lg leading-8 text-slate-700">{item.content}</p>
        </article>
      )}
    </PageContainer>
  );
}

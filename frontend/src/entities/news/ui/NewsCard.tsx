import { Link } from 'react-router-dom';

import type { NewsItem } from '../model/types';

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      {item.imageUrl && <img className="h-48 w-full object-cover" src={item.imageUrl} alt="" />}
      <div className="p-6">
        <time className="text-sm text-slate-500" dateTime={item.publishedAt}>
          {new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' }).format(new Date(item.publishedAt))}
        </time>
        <h2 className="mt-2 text-xl font-semibold text-park-900">{item.title}</h2>
        <p className="mt-3 text-slate-600">{item.excerpt}</p>
        <Link className="mt-5 inline-flex font-medium text-park-700 hover:text-park-600" to={`/news/${item.slug}`}>
          Читать дальше
        </Link>
      </div>
    </article>
  );
}

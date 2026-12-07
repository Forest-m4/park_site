import { apiRequest } from '@/shared/api/http';

import type { NewsItem } from '../model/types';

export const newsApi = {
  getAll: (signal?: AbortSignal) => apiRequest<NewsItem[]>('/news', { signal }),
  getBySlug: (slug: string, signal?: AbortSignal) => apiRequest<NewsItem>(`/news/${slug}`, { signal }),
};

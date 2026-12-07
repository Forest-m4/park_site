import { PageContainer } from '@/shared/ui/page-container';
import { NewsFeed } from '@/widgets/news-feed';

export function NewsPage() {
  return (
    <PageContainer>
      <h1 className="mb-8 text-4xl font-bold text-park-900">Новости парка</h1>
      <NewsFeed />
    </PageContainer>
  );
}

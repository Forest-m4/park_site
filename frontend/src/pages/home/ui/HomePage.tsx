import { Link } from 'react-router-dom';

import { PageContainer } from '@/shared/ui/page-container';

export function HomePage() {
  return (
    <PageContainer>
      <section className="rounded-3xl bg-park-900 px-7 py-16 text-white md:px-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-park-100">Добро пожаловать</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">Место для прогулок, отдыха и встреч</h1>
        <p className="mt-6 max-w-2xl text-lg text-park-100">Следите за новостями парка и выбирайте события на ближайшие выходные.</p>
        <Link className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-park-900" to="/news">
          Смотреть новости
        </Link>
      </section>
    </PageContainer>
  );
}

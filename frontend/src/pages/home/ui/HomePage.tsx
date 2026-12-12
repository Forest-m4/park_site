import { Hero } from '@/widgets/hero';
import { Marquee } from '@/shared/ui/marquee';

import { AfishaSection } from './sections/AfishaSection';
import { AttractionsList } from '@/widgets/attractions-list';
import { GuestCardSection } from './sections/GuestCardSection';
import { HistorySection } from './sections/HistorySection';
import { ParkMap } from '@/widgets/park-map';
import { SpacesSection } from './sections/SpacesSection';
import { VisitorsSection } from './sections/VisitorsSection';

const tapeItems = [
  'Афиша событий',
  '25 аттракционов',
  '−50% по карте гостя',
  'Зимний джаз · 14 декабря',
  'Новая танцплощадка',
  'Вход свободный',
];

export function HomePage() {
  return (
    <>
      <Hero />

      <div className="tape overflow-hidden py-2.5">
        <Marquee duration={34}>
          {tapeItems.map((item) => (
            <span key={item} className="tape-item font-mono text-[0.6875rem] uppercase tracking-[0.18em]">
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      <AfishaSection />
      <ParkMap />
      <AttractionsList />
      <GuestCardSection />
      <HistorySection />
      <SpacesSection />
      <VisitorsSection />
    </>
  );
}

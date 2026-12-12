import { createBrowserRouter } from 'react-router-dom';

import { RootLayout } from '@/app/layout';
import { AboutPage } from '@/pages/about';
import { AttractionsPage } from '@/pages/attractions';
import { ContactsPage } from '@/pages/contacts';
import { DocumentsPage } from '@/pages/documents';
import { EventsPage } from '@/pages/events';
import { GuestCardPage } from '@/pages/guest-card';
import { HomePage } from '@/pages/home';
import { MapPage } from '@/pages/map';
import { NewsDetailsPage } from '@/pages/news-details';
import { NewsPage } from '@/pages/news';
import { VisitorsPage } from '@/pages/visitors';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/news', element: <NewsPage /> },
      { path: '/news/:slug', element: <NewsDetailsPage /> },
      { path: '/events', element: <EventsPage /> },
      { path: '/map', element: <MapPage /> },
      { path: '/attractions', element: <AttractionsPage /> },
      { path: '/guest-card', element: <GuestCardPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/visitors', element: <VisitorsPage /> },
      { path: '/documents', element: <DocumentsPage /> },
      { path: '/contacts', element: <ContactsPage /> },
    ],
  },
]);

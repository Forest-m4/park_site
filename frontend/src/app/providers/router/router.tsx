import { createBrowserRouter } from 'react-router-dom';

import { RootLayout } from '@/app/layout';
import { ContactsPage } from '@/pages/contacts';
import { EventsPage } from '@/pages/events';
import { HomePage } from '@/pages/home';
import { MapPage } from '@/pages/map';
import { NewsDetailsPage } from '@/pages/news-details';
import { NewsPage } from '@/pages/news';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/news', element: <NewsPage /> },
      { path: '/news/:slug', element: <NewsDetailsPage /> },
      { path: '/events', element: <EventsPage /> },
      { path: '/map', element: <MapPage /> },
      { path: '/contacts', element: <ContactsPage /> },
    ],
  },
]);

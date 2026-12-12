import { Outlet } from 'react-router-dom';

import { Cursor } from '@/shared/ui/cursor';
import { PlannerToast } from '@/shared/ui/planner-toast';
import { ScrollProgress } from '@/shared/ui/scroll-progress';
import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

export function RootLayout() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Cursor />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <PlannerToast />
    </div>
  );
}

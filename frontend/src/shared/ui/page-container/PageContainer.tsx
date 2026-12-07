import type { PropsWithChildren } from 'react';

export function PageContainer({ children }: PropsWithChildren) {
  return <div className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8">{children}</div>;
}

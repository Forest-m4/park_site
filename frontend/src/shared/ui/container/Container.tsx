import type { PropsWithChildren } from 'react';

type ContainerProps = PropsWithChildren<{
  className?: string;
  id?: string;
}>;

export function Container({ children, className = '', id }: ContainerProps) {
  return (
    <div
      id={id}
      className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-[100px] ${className}`}
    >
      {children}
    </div>
  );
}

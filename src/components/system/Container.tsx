import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return (
    <main className="mx-auto max-w-7xl w-full px-4 md:px-6 lg:px-8">
      {children}
    </main>
  );
}

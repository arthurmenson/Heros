"use client";

import { usePathname } from "next/navigation";
import Container from "./Container";

interface ConditionalWrapperProps {
  children: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
}

const AB_PATHS = ["/weight-loss-v2", "/weight-loss-v3", "/sexual-health-v2", "/weight-loss-v4", "/weight-loss-v5"];

export default function ConditionalWrapper({
  children,
  header,
  footer,
}: ConditionalWrapperProps) {
  const pathname = usePathname();

  // Check if current path is an A/B test page
  const isABPage = AB_PATHS.some((path) => pathname?.startsWith(path));

  if (isABPage) {
    // For A/B pages, render children without global header/footer/container
    return <>{children}</>;
  }

  // For regular pages, render the standard layout
  return (
    <>
      {header}
      <Container>
        {children}
        {footer}
      </Container>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";

/**
 * Top header for /weight-loss-v6 — just the heros logo, links home.
 * Centered on mobile, left-aligned on desktop (Phase 3).
 */
export default function Header() {
  return (
    <header
      data-section="header"
      className="flex w-full items-center justify-center px-4 py-4 md:justify-start md:px-10 md:py-6 lg:px-16"
    >
      <Link href="/" aria-label="Heros home" className="inline-flex">
        <Image
          src="/wlv5/logo.png"
          alt="Heros"
          width={84}
          height={28}
          priority
          className="block h-7 w-auto md:h-9"
        />
      </Link>
    </header>
  );
}

"use client";

// ...existing code...
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeaderProps } from "@/types";
import { StrapiImage } from "./StrapiImage";
import logoImage from "../../app/heros_logo.jpeg";
// ...existing code...

export default function Header({ header }: { header: HeaderProps }) {
  const [open, setOpen] = useState(false);
  const marqueeItems = header.Marquee || [];

  return (
    <header className="w-full flex flex-col border-b bg-white">
      {/* Marquee stays static */}
      <div className="bg-[#f3f4f5] w-full overflow-hidden py-3 text-sm">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
            (item, i) => (
              <div
                key={i}
                className="flex items-center gap-1 font-medium text-gray-500 text-sm px-6 shrink-0"
              >
                <StrapiImage {...item.Image} width={15} height={15} />
                <span>{item.Text}</span>
              </div>
            ),
          )}
        </div>
      </div>

      {/* Main header content with scale-on-load */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="mx-auto max-w-7xl w-full flex items-center justify-between px-4 md:px-6 lg:px-8 py-2">
          <Link
            href={header.LogoHref || ""}
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-[2rem] md:text-[2.5rem] font-extrabold tracking-tight"
          >
            <img src={logoImage.src} alt={header.LogoText} className="h-6 md:h-8" />
          </Link>

          <nav className="hidden lg:flex items-center font-medium gap-10 font-basic">
            {header.Links.map((link, index) => (
              <Link key={index} href={link.Href} className="hover:opacity-60">
                {link.Text}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <Link
              href={header.ActionButtonHref || ""}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:block cursor-pointer"
            >
              <span className="px-6 py-2 border rounded-full border-gray-300 transition-all duration-300 hover:border-gray-500 font-basic font-medium">
                {header.ActionButton}
              </span>
            </Link>

            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="lg:hidden w-8 h-8 border rounded-full border-gray-300 flex flex-col justify-center items-center relative overflow-hidden"
            >
              <span
                className={`block w-4 h-0.5 bg-black rounded transition-all duration-300 ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`block w-4 h-0.5 bg-black rounded my-1 transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-4 h-0.5 bg-black rounded transition-all duration-300 ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile menu as right drawer overlay (does not shift content) */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="backdrop"
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20 lg:hidden"
            />

            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="fixed top-0 right-0 z-50 h-screen w-[85%] max-w-sm bg-white shadow-2xl lg:hidden"
            >
              <div className="flex justify-end px-6 pt-6">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="w-8 h-8 border rounded-full border-gray-300 flex items-center justify-center text-lg leading-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="m7.76 14.83-2.83 2.83 1.41 1.41 2.83-2.83 2.12-2.12.71-.71.71.71 1.41 1.42 3.54 3.53 1.41-1.41-3.53-3.54-1.42-1.41-.71-.71 5.66-5.66-1.41-1.41L12 10.59 6.34 4.93 4.93 6.34 10.59 12l-.71.71z"></path>
                  </svg>
                </button>
              </div>

              <nav className="flex flex-col py-20 px-6 font-semibold gap-6 text-center">
                {header.Links.map((link, index) => (
                  <Link
                    key={index}
                    href={link.Href}
                    className="opacity-80"
                    onClick={() => setOpen(false)}
                  >
                    {link.Text}
                  </Link>
                ))}

                <Link
                  href={header.ActionButtonHref || ""}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-3 w-full"
                  onClick={() => setOpen(false)}
                >
                  <span className="w-full px-6 py-2 border rounded-full border-gray-300 hover:border-gray-500 font-semibold">
                    {header.ActionButton}
                  </span>
                </Link>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      {/* ...existing code... */}
    </header>
  );
}

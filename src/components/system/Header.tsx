"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { HeaderProps } from "@/types";
import { StrapiImage } from "./StrapiImage";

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
            )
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
            {header.LogoText}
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

      {/* Mobile menu stays as is */}
      {open && (
        <div className="lg:hidden bg-white w-full animate-slideDown">
          <nav className="flex flex-col py-6 px-6 font-semibold gap-6 text-center">
            {header.Links.map((link, index) => (
              <Link key={index} href={link.Href} className="opacity-60">
                {link.Text}
              </Link>
            ))}

            <Link
              href={header.ActionButtonHref || ""}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-3 w-full"
            >
              <span className="w-full px-6 py-2 border rounded-full border-gray-300 hover:border-gray-500 font-semibold">
                {header.ActionButton}
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

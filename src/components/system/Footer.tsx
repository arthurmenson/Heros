"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FooterProps, SocialMediaItem } from "@/types";
import { StrapiImage } from "./StrapiImage";
import { slideIn } from "@/lib/motions";

export function Socials({ media }: { media: SocialMediaItem[] }) {
  return (
    <div className="mt-3 flex items-center gap-2 flex-wrap">
      {media.map((m, k: number) => (
        <Link
          href={m.Href || ""}
          target="_blank"
          rel="noopener noreferrer"
          key={k}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#202020]"
        >
          <StrapiImage
            alternativeText={m.Icon.name}
            url={m.Icon.url}
            className="w-5 h-5"
          />
        </Link>
      ))}
    </div>
  );
}

export default function Footer({ footer }: { footer: FooterProps; }) {
  return (
    <div className="w-full mt-20 mb-10">
      {/* ===================== FOOTER GRID ===================== */}
      <div className="mt-14 bg-black text-white rounded-3xl px-6 py-14">
        {/* MOBILE STACK */}
        <motion.div
          variants={slideIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="md:hidden space-y-10"
        >
          <FooterMobileColumns footer={footer} />
        </motion.div>

        {/* DESKTOP GRID */}
        <motion.div
          variants={slideIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="hidden md:grid grid-cols-4 gap-10"
        >
          <FooterDesktopColumns footer={footer} />
        </motion.div>

        {/* SOCIALS */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-gray-400 text-xs mt-4  md:hidden">
            © 2025 Heros. All rights reserved.
          </p>
          <Link
            href="https://www.legitscript.com/websItes/?checker%20keywords=heroshealth.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex"
          >
            <Image
              src="/certificate.svg"
              className="mx-auto"
              width={70}
              height={70}
              alt="certified"
            />
          </Link>
        </div>

        {/* BOTTOM TEXT IMG */}
        <div className="opacity-40">
          <Image
            src="/herostext.avif"
            width={500}
            height={300}
            alt="herostext"
            className="w-[50%] h-auto mx-auto"
          />
        </div>
      </div>

      <p className="mb-10 text-center items-center justify-center text-gray-500 font-medium hidden md:flex text-sm mt-7">
        © 2025 Heros. All rights reserved.
      </p>
    </div>
  );
}

/* ----------------------------------------------------------
   MOBILE FOOTER
----------------------------------------------------------- */
function FooterMobileColumns({ footer }: { footer: FooterProps }) {
  const ContactSection = footer.Links.find((t) => t.title === "Contacts");
  return (
    <>
      {footer.Links.filter((t) => t.title !== "Contacts").map(
        (section, index) => (
          <div key={index}>
            <div className="mb-3 text-gray-300 opacity-65 font-bold">
              {section.title}
            </div>
            <ul className="space-y-1 text-sm ">
              {section.items.map((i, k) => (
                <li key={k}>
                  <Link href={i.href || ""}>
                    {i.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      <div>
        <div className="text-gray-300 opacity-65 font-bold">Contacts</div>
        <ul className="space-y-1 text-sm mt-4">
          {ContactSection &&
            ContactSection.items.map((i, k) => (
              <li key={k}>
                <Link href={i.href || ""}>
                  {i.text}
                </Link>
              </li>
            ))}
        </ul>
        <Socials media={footer.Medias} />
      </div>
    </>
  );
}

/* ----------------------------------------------------------
   DESKTOP FOOTER
----------------------------------------------------------- */
function FooterDesktopColumns({ footer }: { footer: FooterProps }) {
  const ContactSection = footer.Links.find((t) => t.title === "Contacts");
  return (
    <>
      {footer.Links.filter((t) => t.title !== "Contacts").map(
        (section, index) => (
          <div key={index}>
            <div className="mb-3 text-gray-300 opacity-65 font-bold">
              {section.title}
            </div>
            <ul className="space-y-1 text-sm ">
              {section.items.map((i, k) => (
                <li key={k}>
                  <Link href={i.href || ""}>
                    {i.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      <div>
        <div className="text-gray-300 opacity-65 font-bold">Contacts</div>
        <ul className="space-y-1 text-sm mt-4">
          {ContactSection &&
            ContactSection.items.map((i, k) => (
              <li key={k}>
                <Link href={i.href || ""}>
                  {i.text}
                </Link>
              </li>
            ))}
        </ul>
        <Socials media={footer.Medias} />
      </div>
    </>
  );
}

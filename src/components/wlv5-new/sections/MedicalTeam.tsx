"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type Doctor = {
  name: string;
  credentials?: string;
  bio: string;
  image: { src: string; alt: string; width?: number; height?: number };
};

export type MedicalTeamProps = {
  doctors: ReadonlyArray<Doctor>;
};

/**
 * Medical Team V6 carousel — Figma 8731:474.
 *
 * Horizontal-scroll cards. Each card:
 *   - 289px wide, height auto
 *   - #F6F6F6 bg, 24px rounded, 20px padding
 *   - Doctor portrait at top (rounded-16, square aspect)
 *   - Name (Rethink Sans ExtraBold 16/24 #101828)
 *   - Bio (Rethink Sans Medium 14/22.75 #364153, 80% opacity, centered)
 *
 * Heading is rendered separately by <PhysiciansHeading/> above this
 * component (per Figma 8200:327).
 */
export default function MedicalTeam({ doctors }: MedicalTeamProps) {
  return (
    <motion.section
      data-section="medical-team"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      aria-label="Doctor profiles"
      className="w-full pb-6 md:pb-12"
    >
      <ul className="m-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 [&::-webkit-scrollbar]:hidden md:mx-auto md:max-w-[1080px] md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-10 lg:px-16">
        {doctors.map((d, i) => (
          <motion.li
            key={d.name}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex w-[289px] shrink-0 snap-start flex-col gap-4 rounded-3xl bg-heros-card-grey p-5 md:w-full md:shrink md:p-6"
          >
            {/* Portrait — square aspect, rounded-2xl */}
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-white">
              <Image
                src={d.image.src}
                alt={d.image.alt}
                width={d.image.width ?? 498}
                height={d.image.height ?? 498}
                sizes="(max-width: 767px) 249px, 280px"
                className="block h-full w-full object-cover"
              />
            </div>

            {/* Name */}
            <p className="m-0 text-center font-rethink text-base leading-6 font-extrabold text-heros-azure-11">
              {d.name}
            </p>

            {/* Bio */}
            <p className="m-0 text-center font-rethink text-sm leading-[22.75px] font-medium text-heros-azure-27 opacity-80">
              {d.bio}
            </p>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}

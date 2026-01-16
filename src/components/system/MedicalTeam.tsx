"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Image as ImageType } from "@/types";
import { StrapiImage } from "@/components/system/StrapiImage";
import { fadePop, stagger, headerContainer, headerItem } from "@/lib/motions";

export interface MedicalTeamProps {
  title?: string;
  description?: string;
  doctors?: Array<{
    img?: ImageType;
    name: string;
    title: string;
    desc: string;
  }>;
  badges?: Array<ImageType>;
  sponsors?: Array<ImageType>;
}

const defaultProps: MedicalTeamProps = {
  title: "Meet Your Medical Team",
  description: "Board-certified doctors with 15+ years of experience",
  doctors: [
    {
      // img: "/teams1.svg",
      name: "Dr. Jason Menson, M.D.",
      title: "Chief Medical Innovation Officer",
      desc: `Longevity medicine, regenerative medicine, NAD therapy, stem cell therapy, functional medicine, and anti-aging.`,
    },
    {
      // img: "/teams3.svg",
      name: "Dr. Halland Chen, M.D.",
      title: "Chief Medical Innovation Officer",
      desc: `Longevity medicine, regenerative medicine, NAD therapy, stem cell therapy, functional medicine, and anti-aging.`,
    },
    {
      // img: "/teams2.svg",
      name: "Dr. Halland Chen, M.D.",
      title: "Chief Medical Innovation Officer",
      desc: `Longevity medicine, regenerative medicine, NAD therapy, stem cell therapy, functional medicine, and anti-aging.`,
    },
  ],
  /*badges: [
    {
      url: "/medicalbadge1.svg",
      alt: "badge1",
      width: 250,
      height: 200
    },
    {
      url: "/medicalbadge2.svg",
      alt: "badge2",
      width: 250,
      height: 200
    }
  ],*/
  /*sponsors: [
    { url: "/medicalsponsors1.svg", alt: "sponsor-1", width: 170, height: 170 },
    { url: "/medicalsponsors2.svg", alt: "sponsor-2", width: 170, height: 170 },
    { url: "/medicalsponsors3.svg", alt: "sponsor-3", width: 170, height: 170 },
    { url: "/medicalsponsors4.svg", alt: "sponsor-4", width: 170, height: 170 },
    { url: "/medicalsponsors5.svg", alt: "sponsor-5", width: 170, height: 170 }
  ]*/
};

export default function MedicalTeam({
  title = defaultProps.title,
  description = defaultProps.description,
  doctors = defaultProps.doctors,
  badges = defaultProps.badges,
  sponsors = defaultProps.sponsors,
}: MedicalTeamProps = defaultProps) {
  return (
    <div className="mt-30 w-full">
      {/* ---------------- HEADER ---------------- */}
      {(title || description) && (
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {title && (
            <motion.h4
              className="text-center font-bold text-3xl md:text-5xl"
              variants={headerItem}
            >
              {title}
            </motion.h4>
          )}

          {description && (
            <motion.p
              className="text-center mt-3 text-gray-500 font-medium text-sm md:text-base"
              variants={headerItem}
            >
              {description}
            </motion.p>
          )}
        </motion.div>
      )}

      {/* ========================================================
            MOBILE CAROUSEL
      ========================================================= */}
      {doctors && doctors.length > 0 && (
        <div className="md:hidden mt-10 px-2">
          <Carousel className="w-full">
            <CarouselContent className="-ml-3">
              {doctors.map((doc, i) => (
                <CarouselItem key={i} className="pl-3 basis-[85%]">
                  <div
                    // variants={fadePop}
                    // initial="hidden"
                    // whileInView="show"
                    // viewport={{ once: true, amount: 0.2 }}
                    className="rounded-3xl bg-[#F6F6F6] p-5 h-full flex flex-col"
                  >
                    {/* IMAGE */}
                    {doc.img && (
                      <StrapiImage
                        url={doc.img.url}
                        alternativeText={doc.name}
                        className="w-full h-auto rounded-2xl"
                      />
                    )}

                    {/* CONTENT */}
                    <div className="mt-4">
                      <p className="text-center font-bold text-gray-900">
                        {doc.name}
                      </p>

                      <p className="text-center mt-1 text-xs font-semibold text-gray-600">
                        {doc.title}
                      </p>

                      <p className="mt-3 text-sm text-gray-700 opacity-80 leading-relaxed text-center">
                        {doc.desc}
                      </p>
                    </div>

                    {badges && badges.length > 0 && (
                      <div className="mt-8 flex md:flex-row items-center justify-center gap-2 px-4">
                        {badges.map((badge, idx) => (
                          <StrapiImage
                            key={idx}
                            url={badge.url}
                            alternativeText={badge.alternativeText}
                            className="w-7 h-7 md:w-10 md:h-10"
                          />
                        ))}
                      </div>
                    )}

                    <div className="flex-1"></div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      )}

      {/* ========================================================
            DESKTOP GRID
      ========================================================= */}
      {doctors && doctors.length > 0 && (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="hidden md:grid grid-cols-3 gap-8 mt-10 px-10"
        >
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              variants={fadePop}
              className="rounded-3xl bg-[#F6F6F6] p-6 flex flex-col"
            >
              {doc.img && (
                <StrapiImage
                  url={doc.img.url}
                  alternativeText={doc.name}
                  className="w-full h-auto rounded-2xl"
                />
              )}

              <p className="mt-5 font-semibold text-lg text-center text-gray-900">
                {doc.name}
              </p>

              <p className="mt-1 text-center text-sm font-semibold text-gray-500">
                {doc.title}
              </p>

              <p className="mt-3 font-medium text-sm text-gray-700 opacity-80 text-center leading-relaxed">
                {doc.desc}
              </p>

              {badges && badges.length > 0 && (
                <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-2 px-4">
                  {badges.map((badge, idx) => (
                    <StrapiImage
                      key={idx}
                      url={badge.url}
                      alternativeText={badge.alternativeText}
                      className="w-7 h-7 md:w-10 md:h-10"
                    />
                  ))}
                </div>
              )}

              <div className="flex-1"></div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* ========================================================
          SPONSORS (AFTER EVERYTHING)
      ========================================================= */}
      {sponsors && sponsors.length > 0 && (
        <div className="my-20 flex flex-wrap items-center justify-around gap-6 px-4">
          {sponsors.map((sponsor, idx) => (
            <StrapiImage
              key={idx}
              url={sponsor.url}
              alternativeText={sponsor.alternativeText}
              className="w-15 md:w-20 h-auto opacity-90"
            />
          ))}
        </div>
      )}
    </div>
  );
}

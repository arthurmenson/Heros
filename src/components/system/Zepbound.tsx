import styles from "@/app/weight-loss-v4/styles.module.scss";
import { ButtonLink, Image as ImageType } from "@/types";
import { StrapiImage } from "./StrapiImage";
import Link from "next/link";
import Image from "next/image";

export interface ZepBoundProps {
  title: string;
  subtitle: string;
  description: string;
  image: ImageType;
  button: ButtonLink;
  footer_text: string;
}

export default function ZepBound({ title, subtitle, description, image, button, footer_text }: ZepBoundProps) {
  return (
    <section className={styles["wlv4__zepbound"]}>
      <div className="bg-[#FFDCA7] rounded-3xl p-3 pt-6 pb-[160px] relative overflow-hidden shadow-md">
        <div className="text-center relative z-[3]">
          <h3
            className="text-[32px] font-semibold leading-tight text-white"
            dangerouslySetInnerHTML={{ __html: title }}
          ></h3>
          {subtitle && (
            <h3
              className="mt-8 text-[36px] font-bold text-black leading-tight"
              dangerouslySetInnerHTML={{ __html: subtitle }}
            ></h3>
          )}
        </div>
        <div className="flex justify-between items-end mt-10 relative z-[2]">
          {image && (
            <div className="relative -mt-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <StrapiImage
                url={image.url}
                alternativeText={image.alternativeText}
                className={styles["zepbound__image"]}
              />
              <p className={styles["zepbound__description"]}>
                {description}
              </p>
            </div>
          )}
          <div className="absolute left-1/2 -translate-x-1/2 translate-y-[150px] flex flex-col items-center bottom-1">
            {button && (
              <Link
                href={button.href}
                target={button.target}
                className={styles["zepbound__cta"]}
              >
                {button.text}
              </Link>
            )}
            {footer_text && (
              <span className={styles["zepbound__footer-text"]}>
                {footer_text}
              </span>
            )}
          </div>
        </div>
        <Image
          width={100}
          height={100}
          src="/herostext.avif"
          alt="heros watermark"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full"
        />
      </div>
    </section>
  );
}

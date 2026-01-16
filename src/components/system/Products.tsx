import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductsProps } from "@/types";
import { getStrapiMedia, StrapiImage } from "@/components/system/StrapiImage";

const defaultProps: ProductsProps = {
  mainProducts: [
    {
      title: "Lose Weight",
      subtitle: "with GLP-1s",
      media: {
        ext: ".mp4",
        alternativeText: "",
        url: "/medicine-shake.mp4",
      },
      button: {
        href: "https://intake.heroshealth.com/start-online-visit/sematirzintake",
        text: "Start Quiz",
        target: "_blank",
      },
    },
    {
      title: "Better Sex",
      subtitle: "Starting at $49 first month",
      media: {
        ext: ".jpg",
        url: "/medicine-break.jpg",
        alternativeText: "Better Sex",
      },
      button: {
        href: "https://intake.heroshealth.com/start-online-visit/ed",
        text: "Start Quiz",
        target: "_blank",
      },
    },
  ],
  productCards: [
    {
      image: {
        url: "/nad.avif",
        alternativeText: "",
      },
      title: "Recharge from within",
      hover: "hover:bg-gradient-to-b hover:from-[#7da39b] hover:to-[#add2cb]",
      hover_from: "#7da39b",
      hover_to: "#add2cb",
      href: "https://intake.heroshealth.com/start-online-visit/nadinjection",
    },
    {
      image: {
        url: "/sermoreline.avif",
        alternativeText: "",
      },
      title: "Revitalize",
      hover: "hover:bg-[#9b7e60]",
      hover_from: "#9b7e60",
      hover_to: "#d3b899",
      href: "https://intake.heroshealth.com/start-online-visit/sermorelin-intake",
    },
    {
      image: {
        url: "/pt141.avif",
        alternativeText: "",
      },
      title: "Ignite Desire",
      hover: "hover:bg-[#e6b991]",
      hover_from: "#e6b991",
      hover_to: "#f3ddc8",
      href: "https://intake.heroshealth.com/start-online-visit/pt",
    },
  ],
};

export default function Products({
  mainProducts,
  productCards,
}: ProductsProps = defaultProps) {
  return (
    <>
      {mainProducts && mainProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 md:mt-20 w-full flex flex-row gap-4"
        >
          {mainProducts.map((product, index) => (
            <div
              key={index}
              className="relative flex-1 h-[260px] md:h-[440px] rounded-3xl overflow-hidden"
            >
              {[".mp4"].includes(product.media.ext) ? (
                <video
                  src={getStrapiMedia(product.media.url)}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              ) : (
                <StrapiImage
                  url={product.media.url}
                  alternativeText={product.title}
                  fill
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              )}

              <div
                className={`relative z-10 flex h-full flex-col justify-between p-6 text-black`}
              >
                <div className="flex flex-col items-center justify-center md:items-start md:justify-start">
                  <h2 className="text-center md:text-left text-lg md:text-3xl font-bold mb-2">
                    {product.title}
                  </h2>
                  {product.subtitle && (
                    <p className="text-center md:text-left text-xs font-normal md:text-sm ml-5">
                      {product.subtitle}
                    </p>
                  )}
                </div>

                <div className={index === 0 ? "self-end" : "self-start"}>
                  {product.button && (
                    <Link
                      href={product.button.href}
                      target={product.button.target || "_blank"}
                      className="flex items-center gap-2 bg-black text-white text-xs md:text-sm px-4 py-2 rounded-full outline hover:bg-[rgb(201,141,141)] hover:text-white transition"
                    >
                      {product.button.text} <ArrowRight className="size-3" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {productCards && productCards.length > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-10 grid gap-3 max-[760px]:grid-cols-1 grid-cols-3"
        >
          {productCards.map((element, index) => {
            const styleCard = {
              "--gradient-from": element.hover_from ?? '#7da39b',
              "--gradient-to": element.hover_to ?? '#add2cb',
            } as React.CSSProperties;
            return (
              <div
                key={index}
                className={`product-card rounded-2xl flex items-center justify-between gap-2 bg-[#F9F9F9] p-4 md:p-6 transition`}
                style={styleCard}
              >
                <div className="flex items-center gap-0 relative z-2">
                  <StrapiImage
                    url={element.image.url}
                    alternativeText={element.title}
                  />
                  <span className="-ml-5">{element.image.alternativeText}</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 relative z-2">
                  <div className="font-semibold">{element.title}</div>

                  {element.href ? (
                    <Link
                      href={element.href}
                      target="_blank"
                      className="cursor-pointer py-2 px-3 md:px-6 text-xs md:text-sm font-bold rounded-full outline hover:bg-[#ca8e8e] hover:text-white focus:text-white focus:bg-[#ca8e8e] flex items-center gap-2 transition"
                    >
                      Get Started{" "}
                      <ArrowRight size={14} className="block md:hidden" />
                    </Link>
                  ) : (
                    <span className="cursor-not-allowed py-2 px-3 md:px-6 text-xs md:text-sm font-bold rounded-full outline bg-gray-300 text-white flex items-center gap-2 transition">
                      Out of stock
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      )}
    </>
  );
}

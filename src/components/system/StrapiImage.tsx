import Image from "next/image";
import type { Image as ImageType } from "@/types";
import { BASE_URL as STRAPI_API_URL } from "@/var/cms";

interface StrapiImageProps extends ImageType {
  height?: number;
  width?: number;
  className?: string;
}

export function getStrapiMedia(url: string | null) {
  if (url == null) return null;
  if (url.startsWith("data:")) return url;
  if (url.startsWith("http") || url.startsWith("//")) return url;
  return `${STRAPI_API_URL}${url}`;
}

export const StrapiImage = ({
  url,
  src,
  alternativeText,
  className,
  width,
  height,
  ...rest
}: Readonly<StrapiImageProps & Record<string, unknown>>) => {
  const _url = url ? url : src;
  const imageUrl = getStrapiMedia(_url);
  if (!imageUrl) return null;

  const { documentId, fill, ...validProps } = rest as Record<string, unknown>;

  if (!width || !height) {
    return (
      <img
        alt={alternativeText || ""}
        className={className}
        {...validProps}
        src={imageUrl}
      />
    );
  }

  return (
    <Image
      src={imageUrl}
      width={width}
      height={height}
      alt={alternativeText || ""}
      className={className}
      {...validProps}
    />
  );
};

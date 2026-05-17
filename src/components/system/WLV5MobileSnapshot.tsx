import Image from "next/image";
import Link from "next/link";
import styles from "@/app/weight-loss-v5/styles.module.scss";

/** A transparent click overlay positioned over a CTA button in the snapshot.
 *  All values are percentages relative to the rendered image dimensions, so
 *  they survive responsive scaling (image scales width:100%, overlays scale
 *  with it). */
export interface WLV5SnapshotClickZone {
  /** Top edge as a percent of image height (0–100). */
  topPct: number;
  /** Left edge as a percent of image width (0–100). */
  leftPct: number;
  /** Width as a percent of image width (0–100). */
  widthPct: number;
  /** Height as a percent of image height (0–100). */
  heightPct: number;
  /** Where the click routes. */
  href: string;
  /** Accessible label (screen readers). */
  ariaLabel: string;
}

export interface WLV5MobileSnapshotProps {
  /** Full-res Figma render exported as a single PNG (mobile frame 8200:271). */
  image: { src: string; alt: string; width: number; height: number };
  /** Default intake URL — used as a fallback / for the legacy whole-image
   *  click target if no zones are provided. */
  href: string;
  /** Accessible label for the image itself (decorative when zones exist). */
  ariaLabel?: string;
  /** Click zones overlaying specific CTA buttons in the image. When provided,
   *  the image is NOT a single click target — only the zones are clickable.
   *  Users can scroll/read the snapshot freely.
   *  `readonly` shape supports `as const` content fixtures. */
  clickZones?: ReadonlyArray<WLV5SnapshotClickZone>;
}

/**
 * **Option C — Image-map snapshot with targeted click zones.**
 *
 * Renders the full-res Figma mobile render as a single image, with transparent
 * click overlays positioned over the CTA buttons in the design. Users can
 * scroll and read the snapshot freely; only the overlays route to intake.
 *
 * Zero drift on visuals (the page IS the Figma), conversion CTAs preserved.
 *
 * If `clickZones` is empty/omitted, falls back to whole-image click target
 * (Option A behavior) so the prop is backwards-compatible.
 */
export default function WLV5MobileSnapshot({
  image,
  href,
  ariaLabel = "Heros GLP-1 weight loss program",
  clickZones,
}: WLV5MobileSnapshotProps) {
  const hasZones = clickZones && clickZones.length > 0;

  // Fallback: whole-image click target if no zones defined.
  if (!hasZones) {
    return (
      <div className={styles["wlv5__mobile-snapshot"]}>
        <Link
          href={href}
          aria-label={ariaLabel}
          className={styles["wlv5__mobile-snapshot-link"]}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority
            sizes="100vw"
            className={styles["wlv5__mobile-snapshot-img"]}
          />
        </Link>
      </div>
    );
  }

  // Option C: scrollable image with discrete click overlays.
  return (
    <div className={styles["wlv5__mobile-snapshot"]}>
      <div className={styles["wlv5__mobile-snapshot-stage"]}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority
          sizes="100vw"
          className={styles["wlv5__mobile-snapshot-img"]}
        />
        {clickZones!.map((zone, idx) => (
          <Link
            key={`${zone.topPct}-${zone.leftPct}-${idx}`}
            href={zone.href}
            aria-label={zone.ariaLabel}
            className={styles["wlv5__mobile-snapshot-zone"]}
            style={{
              top: `${zone.topPct}%`,
              left: `${zone.leftPct}%`,
              width: `${zone.widthPct}%`,
              height: `${zone.heightPct}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

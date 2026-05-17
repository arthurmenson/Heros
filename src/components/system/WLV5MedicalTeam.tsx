import Image from "next/image";
import styles from "@/app/weight-loss-v5/styles.module.scss";

interface DoctorSchool {
  src: string;
  alt: string;
}

interface Doctor {
  name: string;
  credentials: string;
  bio: string;
  image: { src: string; alt: string };
  /** Small school/credentialing logos below the bio (Figma 8475:102/103). */
  schools?: ReadonlyArray<DoctorSchool>;
}

export interface WLV5MedicalTeamProps {
  heading: string;
  subhead: string;
  doctors: Doctor[];
}

/**
 * "Meet Your Medical Team" — Figma 8200:326 (heading) + 8475:98 (card).
 *
 * Centered Recoleta heading + Rethink Sans subhead, then the doctor card:
 *   • Photo at top (rounded 16px, square aspect)
 *   • Name (Rethink Sans ExtraBold)
 *   • Bio (Rethink Sans Medium, 80% opacity)
 *   • Optional school logos row at the bottom
 */
export default function WLV5MedicalTeam({
  heading,
  subhead,
  doctors,
}: WLV5MedicalTeamProps) {
  return (
    <section className={styles["wlv5__team"]}>
      <div className={styles["wlv5__team-inner"]}>
        <div className={styles["wlv5__team-header"]}>
          <h2 className={styles["wlv5__team-heading"]}>{heading}</h2>
          <p className={styles["wlv5__team-subhead"]}>{subhead}</p>
        </div>

        <ul className={styles["wlv5__team-list"]}>
          {doctors.map((d) => (
            <li key={d.name} className={styles["wlv5__team-card"]}>
              <div className={styles["wlv5__team-card-photo"]}>
                <Image
                  src={d.image.src}
                  alt={d.image.alt}
                  width={249}
                  height={249}
                  sizes="(max-width: 767px) 250px, 280px"
                />
              </div>
              <h3 className={styles["wlv5__team-card-name"]}>{d.name}</h3>
              {d.credentials && (
                <p className={styles["wlv5__team-card-credentials"]}>
                  {d.credentials}
                </p>
              )}
              <p className={styles["wlv5__team-card-bio"]}>{d.bio}</p>
              {d.schools && d.schools.length > 0 && (
                <ul className={styles["wlv5__team-card-schools"]}>
                  {d.schools.map((s, i) => (
                    <li
                      key={s.alt + i}
                      className={styles["wlv5__team-card-school"]}
                    >
                      <Image src={s.src} alt={s.alt} width={28} height={28} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import { StrapiImage } from "./StrapiImage";
import styles from "@/app/weight-loss-v4/styles.module.scss";
import { ButtonLink, Image as ImageType } from "@/types";

export interface WLV4MapProps {
  tag?: string;
  title?: string;
  description?: string;
  active?: string;
  map?: ImageType | null;
  features?: Array<{ id: number; title: string; image?: ImageType }>; 
  footer_features?: Array<{ id: number; content: string }>;
}

export default function WLV4Map({
  tag,
  title,
  description,
  active,
  map,
  features,
  footer_features,
}: WLV4MapProps) {
  return (
    <section className={styles.wlv4__map ?? "wlv4__map"}>
      <div className={styles["wlv4__hero-content"]}>
        {tag && (
          <div className={styles["wlv4__hero-badge"]} style={{marginBottom: '1rem'}}>
            {tag}
          </div>
        )}

        {title && (
          <h2 className={styles["wlv4__hero-headline"]} dangerouslySetInnerHTML={{ __html: title }} />
        )}

        {description && (
          <div
            className={styles["wlv4__hero-subtext"]}
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}

        <div className={styles["wlv4__map-card"]} style={{marginTop: '1.5rem'}}>
          {map && (
            <div style={{position: 'relative'}}>
              <div style={{position: 'absolute', right: 12, top: 12, background: '#fff', padding: '6px 10px', borderRadius: 999, boxShadow: '0 3px 10px rgba(0,0,0,0.06)', fontSize: '0.95rem'}}>
                {active}
              </div>
              <StrapiImage {...map} width={860} height={420} />
            </div>
          )}

          {features && features.length > 0 && (
            <ul style={{display: 'flex', gap: '1.5rem', marginTop: '1rem', padding: 0, listStyle: 'none'}}>
              {features.map((f) => (
                <li key={f.id} style={{display: 'flex', alignItems: 'center', gap: '.75rem'}}>
                  {f.image && (
                    <div style={{width: 48, height: 48}}>
                      <StrapiImage {...f.image} width={48} height={48} />
                    </div>
                  )}
                  <div style={{fontWeight: 700, color: '#ef6c4f'}}>{f.title}</div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {footer_features && footer_features.length > 0 && (
          <div style={{marginTop: '1.5rem'}}>
            <div style={{background: '#fff', borderRadius: 12, padding: '1rem', boxShadow: '0 6px 18px rgba(15,15,15,0.04)'}}>
              <ul style={{margin: 0, padding: '0 0 0 0', listStyle: 'none'}}>
                {footer_features.map((item) => (
                  <li key={item.id} style={{display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.75rem 0', borderBottom: '1px solid #f1f1f1'}}>
                    <div style={{flex: '0 0 36px', color: '#ef6c4f'}}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="#ef6c4f" strokeWidth="2" fill="#fff"/><path d="M7.5 12.5l2.5 2.5L16.5 9.5" stroke="#ef6c4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <div style={{color: '#444'}} dangerouslySetInnerHTML={{ __html: item.content }} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

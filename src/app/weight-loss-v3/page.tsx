import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import styles from "../weight-loss-v2/styles.module.scss";
import { BASE_URL, Token } from "@/var/cms";
import type { GlobalProps, DynamicData, Component } from "@/types";
import renderComponents from "@/lib/renderComponents";
import Footer from "@/components/system/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-plus-jakarta",
});

// Header Component
function WLV3Header() {
    return (
        <header className={styles.wlv2__header}>
            <div className={styles["wlv2__header-logo"]}>
                <Image
                    src="/wlv2-logo-header.svg"
                    alt="Heros Logo"
                    width={100}
                    height={40}
                    priority
                />
            </div>
        </header>
    );
}

// Main Page Component
export default async function WLV3Page() {
    const headers = {
        Authorization: `Bearer ${Token}`,
    };

    const [globalRes, pageRes] = await Promise.all([
        fetch(`${BASE_URL}/api/global`, {
            method: "GET",
            headers,
            cache: "force-cache",
            next: { revalidate: 3600 },
        }),
        fetch(`${BASE_URL}/api/weight-loss-v3`, {
            method: "GET",
            headers,
            cache: "force-cache",
            next: { revalidate: 3600 },
        })
    ]);

    const { data: globalData }: GlobalProps = await globalRes.json();
    const { data: pageData }: DynamicData = await pageRes.json();

    return (
        <div className={`${styles.wlv2} ${plusJakartaSans.variable}`}>
            <WLV3Header />
            <div className="mx-auto max-w-7xl w-full px-4 md:px-6 lg:px-8">
                {renderComponents(pageData.blocks)}
            </div>
            <Footer footer={globalData.footer} />
        </div>
    );
}

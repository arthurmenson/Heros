"use client";
import { useEffect } from "react";

export default function IntercomClient() {
  useEffect(() => {
    let mounted = true;

    (async () => {
      if (typeof window === "undefined") return;
      try {
        const mod = await import("@intercom/messenger-js-sdk");
        const Intercom = mod?.default ?? mod;
        if (mounted && typeof Intercom === "function") {
          Intercom({ app_id: "lnm8b86k" });
        }
      } catch (err) {
        // fail gracefully in case the SDK isn't available
        // eslint-disable-next-line no-console
        console.warn("Intercom init failed:", err);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return null;
}

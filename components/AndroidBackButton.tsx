"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Native Android system-bar styling and predictable hardware-back navigation.
 * At the home screen the back button is intentionally a no-op, so it cannot
 * accidentally close the store.
 */
export default function AndroidBackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const currentPath = useRef(pathname);

  useEffect(() => {
    currentPath.current = pathname;
  }, [pathname]);

  useEffect(() => {
    let active = true;
    let listener: { remove: () => Promise<void> } | undefined;

    const setup = async () => {
      try {
        const [{ App }, { Capacitor }, { StatusBar, Style }] = await Promise.all([
          import("@capacitor/app"),
          import("@capacitor/core"),
          import("@capacitor/status-bar"),
        ]);

        if (!active || !Capacitor.isNativePlatform()) return;

        await StatusBar.setOverlaysWebView({ overlay: false });
        await StatusBar.setBackgroundColor({ color: "#ffffff" });
        await StatusBar.setStyle({ style: Style.Dark });

        listener = await App.addListener("backButton", ({ canGoBack }) => {
          if (canGoBack) {
            router.back();
            return;
          }

          // A deep-linked screen returns to Home. At Home, stay in the app.
          if (currentPath.current !== "/") router.replace("/");
        });

        if (!active) await listener.remove();
      } catch (error) {
        console.error("Unable to initialise native Android navigation", error);
      }
    };

    void setup();

    return () => {
      active = false;
      if (listener) void listener.remove();
    };
  }, [router]);

  return null;
}

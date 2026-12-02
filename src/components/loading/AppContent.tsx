"use client";

import { ReactNode, useEffect, useState } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navigation/Navbar";
import { AnimatePresence } from "framer-motion";
import LoadingOverlay from "./LoadingOverlay";
import { useNavigation } from "@/contexts/NavigationContext";
import { NAVBAR_DROPDOWN_PRELOADS } from "@/config/preloadImages";
import { preloadImages } from "@/utils/preloadImages";

export default function AppContent({ children }: { children: ReactNode }) {
  const { isNavigating } = useNavigation();
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    // The current page's hero images are already fetched by next/image
    // (priority), so only warm the desktop-only competition dropdown.
    let dropdownTimer: ReturnType<typeof setTimeout> | undefined;
    if (window.matchMedia("(min-width: 1024px)").matches) {
      dropdownTimer = setTimeout(
        () => preloadImages(NAVBAR_DROPDOWN_PRELOADS),
        1500,
      );
    }

    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 1000);
    return () => {
      clearTimeout(timer);
      clearTimeout(dropdownTimer);
    };
  }, []);

  const showOverlay = isInitialLoading || isNavigating;

  return (
    <>
      <AnimatePresence>{showOverlay && <LoadingOverlay />}</AnimatePresence>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

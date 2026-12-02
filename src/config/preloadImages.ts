/**
 * Maps pathnames to the above-the-fold images to preload while the loading
 * overlay is shown during navigation.
 *
 * Only list images that are visible immediately when the page renders, and
 * keep `sizes` identical to the <Image> that renders them (see
 * utils/preloadImages.ts). Every entry costs bandwidth on every navigation.
 */
import type { PreloadImage } from "@/utils/preloadImages";
import { accentImages, backgroundImages } from "./images";

/** HeroBannerModule's default background (used by /sessions and /contact) */
const HERO_BANNER_DEFAULT = "/MULTIMEDIA ASSETS/2025M2/DSC_0535.jpg";

/** Competition dropdown images (DesktopNavbar renders them at sizes="33vw") */
export const NAVBAR_DROPDOWN_PRELOADS: PreloadImage[] = [
  { src: "/WEBSITE MATERIAL/COMPETITION - SVL.jpg", sizes: "33vw" },
  { src: "/WEBSITE MATERIAL/COMPETITION - VAL.jpg", sizes: "33vw" },
  { src: "/WEBSITE MATERIAL/COMPETITION - SVC.jpg", sizes: "33vw" },
];

const fullWidth = (src: string): PreloadImage => ({ src, sizes: "100vw" });

const ROUTE_PRELOADS: Record<string, PreloadImage[]> = {
  "/": [fullWidth(backgroundImages.homePage), { src: accentImages.goldAccent }],
  "/about": [fullWidth(backgroundImages.background)],
  "/history": [fullWidth(backgroundImages.highPerformance2)],
  "/sessions": [fullWidth(HERO_BANNER_DEFAULT)],
  "/sessions/intensive-skill-development": [
    fullWidth(backgroundImages.intensiveSkillDevelopment),
  ],
  "/competition/svl": [fullWidth(backgroundImages.svl)],
  "/competition/val": [
    {
      src: "/WEBSITE MATERIAL/VAL LOGO_画板 1 副本 31.png",
      sizes: "(max-width: 1024px) 100vw, 1152px",
    },
  ],
  "/contact": [fullWidth(HERO_BANNER_DEFAULT)],
  "/shop": [fullWidth(backgroundImages.highPerformance2)],
};

/**
 * Returns images to preload for a given pathname.
 * Handles exact matches and dynamic routes (e.g. /event/[id]).
 */
export function getPreloadUrls(pathname: string): PreloadImage[] {
  const normalized = pathname.replace(/\/$/, "") || "/";

  if (ROUTE_PRELOADS[normalized]) {
    return ROUTE_PRELOADS[normalized];
  }

  if (normalized.startsWith("/event/")) {
    return [fullWidth(backgroundImages.highPerformance2)];
  }

  return [];
}

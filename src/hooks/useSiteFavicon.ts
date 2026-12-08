import { useEffect } from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { faviconPublicUrl } from "@/lib/faviconPublish";

/** Points every browser-tab icon of the page at the given image; the built-in icons stay when it is empty. */
export function applyFavicon(url: string | null | undefined, doc: Document = document) {
  if (!url) return;
  const links = doc.head.querySelectorAll<HTMLLinkElement>('link[rel~="icon"], link[rel="apple-touch-icon"]');
  links.forEach((link) => {
    // A leftover type (the built-in icon is an SVG) would make browsers skip an uploaded PNG.
    link.removeAttribute("type");
    link.href = url;
  });
  if (links.length === 0) {
    const link = doc.createElement("link");
    link.rel = "icon";
    link.href = url;
    doc.head.appendChild(link);
  }
}

/** Shows the favicon uploaded in the panel on every page, the panel included. */
export const useSiteFavicon = () => {
  const { data: siteSettings } = useSiteSettings();
  const source = siteSettings?.favicon_url;
  useEffect(() => {
    // The page already links the icon this build shipped; crawlers must keep reading that same-origin file.
    if (!source || source === import.meta.env.VITE_BUILT_FAVICON_SOURCE) return;
    // The published square icon, with a marker that changes with each upload so the tab refreshes at once.
    applyFavicon(`${faviconPublicUrl()}?v=${encodeURIComponent(source.split("/").pop() ?? "")}`);
  }, [source]);
};

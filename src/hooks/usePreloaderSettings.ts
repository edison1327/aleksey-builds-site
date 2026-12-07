import { useEffect, useState } from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import {
  PRELOADER_DEFAULTS,
  cachePreloaderSettings,
  readCachedPreloaderSettings,
  resolvePreloaderSettings,
} from "@/lib/preloaderSettings";

/** Loading-screen values from the panel; `ready` is false only on a first visit, until they arrive. */
export const usePreloaderSettings = () => {
  const { data, isLoading } = useSiteSettings();
  const [cached] = useState(readCachedPreloaderSettings);

  useEffect(() => {
    if (data) cachePreloaderSettings(resolvePreloaderSettings(data));
  }, [data]);

  return {
    settings: data ? resolvePreloaderSettings(data) : cached ?? PRELOADER_DEFAULTS,
    ready: Boolean(data) || Boolean(cached) || !isLoading,
  };
};

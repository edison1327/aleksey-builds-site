import { supabase } from "@/integrations/supabase/client";

const BUCKET = "work-order-media";
/** Lifetime of a link to a private work-order file (photo, signature); kept short because the link alone opens it. */
export const MEDIA_LINK_SECONDS = 300;

/** Storage path of a saved file. Older rows hold a full signed link; its path is read back from it. */
export const mediaPath = (value: string | null | undefined): string | null => {
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) return value;
  const match = value.match(new RegExp(`/${BUCKET}/([^?]+)`));
  return match ? decodeURIComponent(match[1]) : null;
};

/** Fresh short-lived link for a saved file, or null when it cannot be opened. */
export async function signedMediaUrl(value: string | null | undefined): Promise<string | null> {
  const path = mediaPath(value);
  if (!path) return null;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(path, MEDIA_LINK_SECONDS);
  return data?.signedUrl ?? null;
}

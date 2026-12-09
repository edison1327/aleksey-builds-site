import { supabase } from "@/integrations/supabase/client";

const BUCKET = "work-order-media";
/** Storage path of a saved file. Older rows hold a full signed link; its path is read back from it. */
export const mediaPath = (value: string | null | undefined): string | null => {
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) return value;
  const match = value.match(new RegExp(`/${BUCKET}/([^?]+)`));
  return match ? decodeURIComponent(match[1]) : null;
};

/**
 * Downloads a saved file with the signed-in session. Nothing shareable is created: access is
 * checked on every read, so it ends the moment the account loses permission.
 */
export async function downloadMedia(value: string | null | undefined): Promise<Blob | null> {
  const path = mediaPath(value);
  if (!path) return null;
  const { data, error } = await supabase.storage.from(BUCKET).download(path);
  return error ? null : data;
}

/** The file as inline data, for documents generated in the browser (PDF). */
export async function mediaDataUrl(value: string | null | undefined): Promise<string | null> {
  const blob = await downloadMedia(value);
  if (!blob) return null;
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(blob);
  });
}

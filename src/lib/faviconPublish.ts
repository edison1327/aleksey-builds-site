import { supabase } from "@/integrations/supabase/client";

const BUCKET = "site-images";
/** Fixed place the site icon is published to; index.html points at it, so search engines read it without a new publish. */
export const FAVICON_PATH = "branding/favicon.png";
/** Square and a multiple of 48 px, as Google asks of a site icon. */
export const FAVICON_SIZE = 192;

export const faviconPublicUrl = () => supabase.storage.from(BUCKET).getPublicUrl(FAVICON_PATH).data.publicUrl;

/** Where an image of the given size is drawn so it fits a square without being stretched. */
export function fitInSquare(width: number, height: number, size: number = FAVICON_SIZE) {
  const scale = Math.min(size / width, size / height);
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  return { x: Math.round((size - w) / 2), y: Math.round((size - h) / 2), w, h };
}

const loadImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("No se pudo leer la imagen del favicon."));
    image.src = url;
  });

/** Turns the uploaded image into a square icon and publishes it at the fixed address. */
export async function publishFavicon(sourceUrl: string): Promise<string> {
  const image = await loadImage(sourceUrl);
  const canvas = document.createElement("canvas");
  canvas.width = FAVICON_SIZE;
  canvas.height = FAVICON_SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("No se pudo preparar el favicon.");
  const { x, y, w, h } = fitInSquare(image.naturalWidth, image.naturalHeight);
  context.drawImage(image, x, y, w, h);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("No se pudo preparar el favicon.");
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(FAVICON_PATH, blob, { upsert: true, contentType: "image/png", cacheControl: "3600" });
  if (error) throw error;
  return faviconPublicUrl();
}

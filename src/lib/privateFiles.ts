import { supabase } from "@/integrations/supabase/client";

/**
 * Saves a private stored file to the device, read with the signed-in session.
 * No link is created: access is checked on the read itself, so it ends when the account loses permission.
 * Returns an error message when the file could not be read.
 */
export async function downloadPrivateFile(bucket: string, path: string, fileName: string): Promise<string | null> {
  const { data, error } = await supabase.storage.from(bucket).download(path);
  if (error || !data) return error?.message || "Archivo no disponible";
  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName || path.split("/").pop() || "archivo";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
  return null;
}

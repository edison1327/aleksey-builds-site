import { useEffect, useState } from "react";
import { downloadMedia } from "@/lib/workOrderMedia";

interface PrivateMediaImageProps {
  /** Storage path saved with the record. */
  value: string | null | undefined;
  alt: string;
  className?: string;
  /** Wraps the image in a link that opens it in a new tab. */
  linked?: boolean;
}

/** Shows a private work-order file read with the signed-in session; the address only works in this browser tab. */
const PrivateMediaImage = ({ value, alt, className, linked }: PrivateMediaImageProps) => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;
    setUrl(null);
    if (!value) return;
    downloadMedia(value).then((blob) => {
      if (cancelled || !blob) return;
      objectUrl = URL.createObjectURL(blob);
      setUrl(objectUrl);
    });
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [value]);

  if (!url) return null;
  const image = <img src={url} alt={alt} className={className} loading="lazy" />;
  return linked ? (
    <a href={url} target="_blank" rel="noreferrer" className="shrink-0">
      {image}
    </a>
  ) : (
    image
  );
};

export default PrivateMediaImage;

import { useQuery } from "@tanstack/react-query";
import { MEDIA_LINK_SECONDS, signedMediaUrl } from "@/lib/workOrderMedia";

interface SignedMediaImageProps {
  /** Storage path saved with the record. */
  value: string | null | undefined;
  alt: string;
  className?: string;
  /** Wraps the image in a link that opens it in a new tab. */
  linked?: boolean;
}

/** Shows a private work-order file through a link that expires in minutes instead of a stored long-lived one. */
const SignedMediaImage = ({ value, alt, className, linked }: SignedMediaImageProps) => {
  const { data: url } = useQuery({
    queryKey: ["work-order-media", value],
    queryFn: () => signedMediaUrl(value),
    enabled: Boolean(value),
    staleTime: (MEDIA_LINK_SECONDS - 60) * 1000,
    gcTime: (MEDIA_LINK_SECONDS - 60) * 1000,
  });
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

export default SignedMediaImage;

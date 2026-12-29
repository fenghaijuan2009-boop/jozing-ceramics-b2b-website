import { productVideos } from "./product-videos";
import { VideoDialog } from "./video-dialog";

type Props = { code: string; name: string; href: string; onPlayingChange?: (open: boolean) => void };

// A card without a registered film keeps its original link and emits no player markup.
export function ProductVideoButton({ code, name, href, onPlayingChange }: Props) {
  const video = productVideos[code];
  if (!video) return null;
  return <VideoDialog code={code} name={name} video={video} href={href} onPlayingChange={onPlayingChange} />;
}

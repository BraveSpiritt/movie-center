import { useEffect, useState } from "react";

export function useImageToVideoDelay(
  dependency: unknown,
  delay: number = 2000
) {
  const [showVideo, setShowVideo] = useState(false);
  useEffect(() => {
    if (!dependency) return;
    setShowVideo(false);
    const timer = setTimeout(() => setShowVideo(true), delay);
    return () => clearTimeout(timer);
  }, [dependency, delay]);

  return showVideo;
}

import { useState } from "react";

export function useGallery(images: string[]) {
  const [index, setIndex] = useState(0);
  return { index, setIndex, current: images[index] };
}

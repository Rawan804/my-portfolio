import { useGallery } from "../hooks/useGallery";

type Props = { images: string[]; name: string };

export function Gallery({ images, name }: Props) {
  const { index, setIndex, current } = useGallery(images);
  if (!current) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-[#f3e3d0] text-sm opacity-80">
        Screenshots coming soon ☁️
      </div>
    );
  }
  return (
    <div>
      <img src={current} alt={`${name} screenshot ${index + 1}`} className="aspect-video w-full rounded-2xl bg-white/60 object-contain" />
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              aria-label={`Show screenshot ${i + 1}`}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${i === index ? "border-[#6f4e37]" : "border-transparent"}`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

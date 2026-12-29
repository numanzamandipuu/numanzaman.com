import type { ImageMetadata } from "astro";

// Every image under src/assets/img, looked up by its path inside that folder.
const files = import.meta.glob<ImageMetadata>("/src/assets/img/**/*.{jpg,png,webp}", {
  eager: true,
  import: "default",
});

export function getImg(file: string): ImageMetadata {
  const img = files[`/src/assets/img/${file}`];
  if (!img) throw new Error(`Image not found: src/assets/img/${file}`);
  return img;
}

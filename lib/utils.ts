/**
 * Extracts a descriptive product name from an image path.
 * If the filename is just a number or too short, it falls back to a generic name including the category.
 */
export function getProductNameFromImage(img: string, categoryName: string): string {
  let rawFName = img.split("/").pop()?.replace(/\.[^/.]+$/, "") || "";

  // Remove NADIR or OCEAN brand suffix (case-insensitive), preserving trailing parenthetical identifiers e.g. (2)
  rawFName = rawFName
    .replace(/[-_\s]?(NADIR|OCEAN)(?=\s*\(\d+\)|$)/gi, "")
    .replace(/[-_\s]?(NADIR|OCEAN)/gi, "");

  // Only treat purely numeric filenames (e.g. "37.png") or 1-2 char codes as generic
  if (/^\d+$/.test(rawFName.trim()) || rawFName.trim().length <= 2) {
    rawFName = `Premium ${categoryName}`;
  }

  // Replace underscores and hyphens with spaces for better readability
  return rawFName.replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();
}

export function encodePublicAssetPath(filePath: string): string {
  return filePath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export function parseProductRouteId(id: string): { slug: string; index: number } {
  const lastDashIndex = id.lastIndexOf("-");

  if (lastDashIndex === -1) {
    return { slug: id, index: -1 };
  }

  return {
    slug: id.slice(0, lastDashIndex),
    index: Number(id.slice(lastDashIndex + 1)),
  };
}

export function buildWhatsAppQuoteUrl(
  productName: string,
  imagePath?: string,
  origin?: string
): string {
  const imageLine =
    imagePath && origin
      ? `\n\nProduct Image: ${origin}${encodePublicAssetPath(imagePath)}`
      : "";
  const message = `Hi! I am interested in ${productName}.${imageLine}`;
  return `https://api.whatsapp.com/send?phone=919711261091&text=${encodeURIComponent(message)}`;
}

export function getProductSubBrand(imagePath: string): "Nadir" | "Ocean" | null {
  if (imagePath.includes("GLASSWARE_NADIR")) return "Nadir";
  if (imagePath.includes("GLASSWARE_OCEAN")) return "Ocean";
  return null;
}

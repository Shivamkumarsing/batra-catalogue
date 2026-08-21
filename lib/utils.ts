/**
 * Extracts a descriptive product name from an image path.
 * If the filename is just a number or too short, it falls back to a generic name including the category.
 */
export function getProductNameFromImage(img: string, categoryName: string): string {
  let rawFName = img.split('/').pop()?.replace(/\.[^/.]+$/, "") || "";
  
  // Remove NADIR or OCEAN brand suffix (case-insensitive), preserving trailing parenthetical identifiers e.g. (2)
  rawFName = rawFName
    .replace(/[-_\s]?(NADIR|OCEAN)(?=\s*\(\d+\)|$)/gi, "")
    .replace(/[-_\s]?(NADIR|OCEAN)/gi, "");

  // If the filename starts with a number or is just a single number/short string,
  // it might not be descriptive, so we use the category name.
  if (/^\d+/.test(rawFName) || rawFName.trim().length <= 2) {
    rawFName = `Premium ${categoryName}`;
  }
  
  // Replace underscores and hyphens with spaces for better readability
  return rawFName.replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();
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

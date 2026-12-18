export type PdfCatalog = {
  id: string;
  label: string;
  tag: string;
  href: string;
};

export const pdfCatalogs: PdfCatalog[] = [
  {
    id: "dinewell-fusion",
    label: "Dinewell Fusion",
    tag: "2026",
    href: "/catalogs/dinewell-fusion.pdf",
  },
  {
    id: "ivo-cutelarias",
    label: "IVO Cutelarias",
    tag: "2026",
    href: "/catalogs/ivo-cutelarias.pdf",
  },
  {
    id: "lacor",
    label: "Lacor",
    tag: "2026",
    href: "/catalogs/lacor.pdf",
  },
  {
    id: "lava",
    label: "LAVA",
    tag: "2026",
    href: "/catalogs/lava.pdf",
  },
  {
    id: "luxerio",
    label: "Luxerio",
    tag: "eCatalog",
    href: "/catalogs/luxerio.pdf",
  },
  {
    id: "sc-catalogue",
    label: "SC Catalogue",
    tag: "2027",
    href: "/catalogs/sc-catalogue.pdf",
  },
  {
    id: "sovol-bakeware",
    label: "Sovol Bakeware",
    tag: "2026",
    href: "/catalogs/sovol-bakeware.pdf",
  },
  {
    id: "vecktra-dinnerware",
    label: "Vecktra Dinnerware",
    tag: "Natural",
    href: "/catalogs/vecktra-dinnerware.pdf",
  },
];

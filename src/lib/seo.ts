import type { Metadata } from "next";

export const SITE_URL = "https://orion.ukmfriset.or.id";
export const ORGANIZATION_ID = "https://ukmfriset.or.id/#organization";
export const SITE_ID = `${SITE_URL}/#website`;
export const routes = {
  home: { path: "/", name: "On Birthday RISET Goes On", description: "ORION merupakan acara tahunan peringatan HUT UKM-F RISET FISIB Universitas Trunojoyo Madura yang mewadahi kolaborasi, inovasi, dan pengembangan potensi generasi muda." },
  essay: { path: "/essay-competition", name: "Essay Competition", description: "Informasi Essay Competition ORION, ketentuan peserta, jadwal, dewan juri, penghargaan, dan pendaftaran." },
  webinar: { path: "/webinar", name: "Webinar Nasional", description: "Informasi Webinar Nasional ORION, materi, pembicara, manfaat kegiatan, dan pendaftaran." },
  rpk: { path: "/riset-pulang-kampus", name: "Riset Pulang Kampus", description: "Informasi Riset Pulang Kampus ORION, agenda kegiatan, lokasi, dan pendaftaran." },
} as const;
export type RouteKey = keyof typeof routes;

export function editionName(version?: string) {
  return `ORION ${version?.trim() || "6.0"}`;
}

export function pageMetadata(key: RouteKey, version?: string): Metadata {
  const route = routes[key];
  const edition = editionName(version);
  const title = key === "home" ? `${edition} – ${route.name}` : `${route.name} – ${edition}`;
  const url = `${SITE_URL}${route.path}`;
  const image = `${SITE_URL}/images/seo/orion.jpg`;
  return {
    title,
    description: route.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "id_ID", siteName: "ORION", title,
      description: route.description, url,
      images: [{ url: image, width: 1200, height: 630, alt: "ORION – UKM-F RISET" }],
    },
    twitter: { card: "summary_large_image", title, description: route.description, images: [image] },
  };
}

export function pageGraph(key: RouteKey, version?: string) {
  const route = routes[key];
  const url = `${SITE_URL}${route.path}`;
  const edition = editionName(version);
  const graph: Record<string, unknown>[] = [
    { "@type": "Organization", "@id": ORGANIZATION_ID, name: "UKM-F RISET FISIB UTM", url: "https://ukmfriset.or.id/" },
    { "@type": "WebSite", "@id": SITE_ID, url: `${SITE_URL}/`, name: "ORION", alternateName: "On Birthday RISET Goes On", inLanguage: "id", publisher: { "@id": ORGANIZATION_ID } },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: key === "home" ? `${edition} – ${route.name}` : `${route.name} – ${edition}`, description: route.description, inLanguage: "id", isPartOf: { "@id": SITE_ID }, ...(key === "home" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }) },
  ];
  if (key !== "home") {
    graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "ORION", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: route.name, item: url },
    ] });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

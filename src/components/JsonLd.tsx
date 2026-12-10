import { pageGraph, serializeJsonLd, type RouteKey } from "@/lib/seo";

export default function JsonLd({ route, version }: { route: RouteKey; version?: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageGraph(route, version)) }} />;
}

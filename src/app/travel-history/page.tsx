import type { Metadata } from "next";
import TravelAtlas from "@/components/TravelAtlas";

export const metadata: Metadata = {
  title: "My Travel History | Desktodiscovery’s Travel Atlas",
  description:
    "Interactive 2013–2026 travel atlas covering 34 countries and 95+ cities.",
};

export default function TravelHistoryPage() {
  return <TravelAtlas />;
}

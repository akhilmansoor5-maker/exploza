import type { Metadata } from "next";
import { InfluencerDesk } from "@/components/influencer/InfluencerDesk";

export const metadata: Metadata = { title: "Influencer desk" };

export default function InfluencerPage() {
  return <InfluencerDesk />;
}

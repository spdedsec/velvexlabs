import type { Metadata } from "next";
import { JournalIndexContent } from "@/components/JournalIndexContent";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes on branding, software architecture, design systems, and web performance from Velvex Labs.",
};

export default function JournalIndexPage() {
  return <JournalIndexContent />;
}

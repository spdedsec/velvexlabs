import { RunningHead } from "@/components/RunningHead";
import { Hero } from "@/components/Hero";
import { HomePracticeSection } from "@/components/HomePracticeSection";
import { SelectedWork } from "@/components/SelectedWork";
import { WorkflowPreview } from "@/components/WorkflowPreview";
import { HomeJournalSection } from "@/components/HomeJournalSection";
import { HOME_SECTIONS } from "@/lib/sections";

export default function HomePage() {
  return (
    <>
      <RunningHead sections={HOME_SECTIONS} />
      <main>
        <Hero />
        <HomePracticeSection />
        <SelectedWork />
        <WorkflowPreview />
        <HomeJournalSection />
      </main>
    </>
  );
}

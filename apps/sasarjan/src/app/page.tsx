import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import WhatIsSaSarjan from "@/components/sections/WhatIsSaSarjan";
import OurVision from "@/components/sections/OurVision";
import AreasOfProsperity from "@/components/sections/AreasOfProsperity";
import HowItWorks from "@/components/sections/HowItWorks";
import ChooseYourPath from "@/components/sections/ChooseYourPath";
import Ecosystem from "@/components/sections/Ecosystem";
import CoCreationInAction from "@/components/sections/CoCreationInAction";
import JoinMovement from "@/components/sections/JoinMovement";

export const metadata: Metadata = {
  title: "SaSarjan | Collective Prosperity Platform — Co-Learn, Co-Build, Co-Earn, Co-Create",
  description:
    "SaSarjan is an ecosystem where entrepreneurs, institutions, and changemakers connect, contribute, and co-create shared value for collective prosperity.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WhatIsSaSarjan />
      <OurVision />
      <AreasOfProsperity />
      <HowItWorks />
      <ChooseYourPath />
      <Ecosystem />
      <CoCreationInAction />
      <JoinMovement />
    </main>
  );
}

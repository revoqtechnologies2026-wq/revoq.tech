"use client";

import Hero from "@/components/sections/Hero";
import ServiceStack from "@/components/sections/ServiceStack";
import Showcase from "@/components/sections/Showcase";
import SeoSection from "@/components/sections/SeoSection";
import Pillars from "@/components/sections/Pillars";
import Process from "@/components/sections/Process";
import Reach from "@/components/sections/Reach";
import Faq from "@/components/sections/Faq";
import CtaBand from "@/components/sections/CtaBand";

/** Light and dark sections alternate: stack, showcase (violet), SEO, wheel (black), process. */
export default function HomeView() {
  return (
    <>
      <Hero />
      <ServiceStack index="01" />
      <Showcase />
      <SeoSection index="02" />
      <Pillars index="03" />
      <Process index="04" />
      <Reach index="05" />
      <Faq index="06" />
      <CtaBand />
    </>
  );
}

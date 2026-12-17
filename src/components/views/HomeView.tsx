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

/** Light and dark sections alternate: stack, showcase, SEO, wheel (black), process. */
export default function HomeView() {
  return (
    <>
      <Hero />
      <ServiceStack index="01" />
      <Showcase index="02" />
      <SeoSection index="03" />
      <Pillars />
      <Process index="04" />
      <Reach index="05" />
      <Faq index="06" />
      <CtaBand />
    </>
  );
}

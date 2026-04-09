"use client";

import { useScrollAnimations } from "@/hooks/useGsap";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import HowItWorks from "@/components/HowItWorks";
import Demo from "@/components/Demo";
import TechStack from "@/components/TechStack";
import Architecture from "@/components/Architecture";
import UseCases from "@/components/UseCases";
import Limitations from "@/components/Limitations";
import Future from "@/components/Future";
import CTADocs from "@/components/CTADocs";
import Footer from "@/components/Footer";

export default function Home() {
  useScrollAnimations();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Demo />
        <TechStack />
        <Architecture />
        <UseCases />
        <Limitations />
        <Future />
        <CTADocs />
      </main>
      <Footer />
    </>
  );
}

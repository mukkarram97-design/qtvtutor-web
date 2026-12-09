import Splash from "@/components/splash/Splash";
import Hero from "@/components/home/Hero";
import Audiences from "@/components/home/Audiences";
import ClassroomDemo from "@/components/home/ClassroomDemo";
import Journey from "@/components/home/Journey";
import Suites from "@/components/home/Suites";
import Ecosystem from "@/components/home/Ecosystem";
import Credentials from "@/components/home/Credentials";
import HowItWorks from "@/components/home/HowItWorks";
import Courses from "@/components/home/Courses";
import Gallery from "@/components/home/Gallery";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";
import Testimonials from "@/components/home/Testimonials";
import AppPromo from "@/components/home/AppPromo";
import OfferCTA from "@/components/lead/OfferCTA";
import FinalCTA from "@/components/home/FinalCTA";
import StickyCTA from "@/components/lead/StickyCTA";

export default function Home() {
  return (
    <>
      <Splash />
      <Hero />
      <ClassroomDemo />
      <Audiences />
      <Credentials />
      <Journey />
      <OfferCTA />
      <Suites />
      <Ecosystem />
      <HowItWorks />
      <Courses />
      <Gallery />
      <Stats />
      <Features />
      <Testimonials />
      <AppPromo />
      <FinalCTA />
      <StickyCTA />
    </>
  );
}

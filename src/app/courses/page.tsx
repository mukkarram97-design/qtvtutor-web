import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CourseExplorer from "@/components/ui/CourseExplorer";
import FinalCTA from "@/components/home/FinalCTA";
import { audiences, type Audience } from "@/lib/site";

export const metadata: Metadata = { title: "Online Quran courses for children, adults and sisters" };

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ for?: string }> }) {
  const { for: f } = await searchParams;
  const initial = (audiences.some((a) => a.id === f) ? f : "all") as Audience | "all";
  return (
    <>
      <PageHero arabic="الدورات" title="Every Course, Taught One-to-One." lede="Choose by who is learning. Not sure which level? Book the free assessment and a senior mentor will recommend one." />
      <section data-nav-theme="light" className="bg-sage py-20 md:py-28">
        <div className="container-x"><CourseExplorer initial={initial} /></div>
      </section>
      <FinalCTA />
    </>
  );
}

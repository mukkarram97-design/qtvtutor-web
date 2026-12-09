import Link from "next/link";
import CourseExplorer from "@/components/ui/CourseExplorer";
import { RevealHeading } from "@/components/ui/Reveal";
import { courses } from "@/lib/site";

export default function Courses() {
  return (
    <section data-nav-theme="light" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <RevealHeading className="text-[clamp(2.4rem,4.4vw,4rem)] text-night">What Would You Like to Learn?</RevealHeading>
          <p className="lede md:justify-self-end">{courses.length} courses, from first letters to full memorisation. Every one taught live, one-to-one.</p>
        </div>
        <CourseExplorer limit={8} />
        <Link href="/courses" className="btn btn-emerald mt-10">See Every Course</Link>
      </div>
    </section>
  );
}

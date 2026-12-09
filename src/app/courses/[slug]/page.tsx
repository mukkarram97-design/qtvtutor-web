import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import TrialForm from "@/components/ui/TrialForm";
import { audiences, courses, features } from "@/lib/site";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = courses.find((x) => x.slug === slug);
  return c ? { title: `${c.title} — online, one-to-one`, description: c.summary } : {};
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();
  const forWho = course.audience.map((a) => audiences.find((x) => x.id === a)?.title).filter(Boolean).join(", ");
  const related = courses.filter((c) => c.slug !== course.slug && c.audience.some((a) => course.audience.includes(a))).slice(0, 3);

  return (
    <>
      <PageHero arabic={course.arabic} title={course.title} lede={course.summary} />
      <section data-nav-theme="light" className="bg-sage py-20 md:py-28">
        <div className="container-x grid gap-14 md:grid-cols-[1.3fr_1fr]">
          <div>
            <dl className="grid grid-cols-3 gap-4 border-y border-night/15 py-6">
              <div><dt className="text-sm text-mist">Level</dt><dd className="font-display text-xl text-night">{course.level}</dd></div>
              <div><dt className="text-sm text-mist">For</dt><dd className="font-display text-xl text-night">{forWho}</dd></div>
              <div><dt className="text-sm text-mist">Ages</dt><dd className="font-display text-xl text-night">{course.ages ?? "All ages"}</dd></div>
            </dl>
            <h2 className="mt-14 text-4xl text-night">What You’ll Be Able to Do</h2>
            <ol className="mt-6 space-y-4">
              {course.outcomes.map((o, i) => (
                <li key={o} className="flex gap-5 rounded-2xl bg-white p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-night font-display text-gold">{i + 1}</span>
                  <span className="self-center text-lg text-night">{o}</span>
                </li>
              ))}
            </ol>
            <h2 className="mt-14 text-4xl text-night">Included</h2>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {features.slice(0, 6).map((f) => <li key={f.title} className="border-t border-night/15 py-4"><span className="font-display text-xl text-night">{f.title}</span><p className="text-base text-mist lg:text-sm">{f.text}</p></li>)}
            </ul>
          </div>
          <aside className="md:sticky md:top-28 md:self-start">
            <div data-nav-theme="dark" className="rounded-[28px] bg-night p-7 text-white md:p-8">
              <p className="font-display text-3xl">Try This Course Free</p>
              <p className="mb-6 mt-2 text-white/65">Book a free assessment and trial class.</p>
              <TrialForm dark />
            </div>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section data-nav-theme="light" className="bg-white py-20">
          <div className="container-x">
            <h2 className="text-4xl text-night">Students Also Take</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/courses/${r.slug}`} className="group rounded-[24px] border border-night/10 p-7 transition hover:border-emerald">
                  <p className="arabic text-4xl text-gold">{r.arabic}</p>
                  <p className="mt-4 font-display text-2xl text-night group-hover:text-emerald">{r.title}</p>
                  <p className="mt-2 text-base text-mist lg:text-sm">{r.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

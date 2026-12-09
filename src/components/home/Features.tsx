import { features } from "@/lib/site";
import AnimatedMark from "@/components/ui/AnimatedMark";

export default function Features() {
  return (
    <section data-nav-theme="light" className="bg-sage py-24 md:py-32">
      <div className="container-x grid gap-14 md:grid-cols-[0.9fr_1.1fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <AnimatedMark className="h-16 w-20" parallax={false} />
          <h2 className="mt-6 h-section text-night">Included with Every Class.</h2>
          <p className="lede mt-5">No add-ons and no surprises. This is what every QTV student gets, whichever course and plan they choose.</p>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f.title} className="border-t border-night/15 py-7">
              <h3 className="font-display text-2xl text-night">{f.title}</h3>
              <p className="mt-2 text-mist">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

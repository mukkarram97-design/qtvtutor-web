import AnimatedMark from "@/components/ui/AnimatedMark";
import { RevealHeading } from "@/components/ui/Reveal";

export default function PageHero({ title, lede, arabic }: { title: string; lede?: string; arabic?: string }) {
  return (
    <section data-nav-theme="dark" className="relative overflow-hidden bg-night pb-20 pt-44 text-white md:pb-28 md:pt-52">
      <div className="pattern-girih absolute inset-0 opacity-70" />
      <AnimatedMark variant="gold" className="pointer-events-none absolute -right-24 top-16 h-[360px] w-[460px] opacity-25 max-md:-right-40 max-md:h-[260px] max-md:w-[330px]" />
      <div className="container-x relative">
        {arabic && <p className="arabic text-5xl text-gold md:text-6xl">{arabic}</p>}
        <RevealHeading as="h1" className="mt-4 max-w-[18ch] text-[clamp(2.6rem,6vw,5rem)]">{title}</RevealHeading>
        {lede && <p className="mt-6 max-w-[56ch] text-lg text-white/70">{lede}</p>}
      </div>
    </section>
  );
}

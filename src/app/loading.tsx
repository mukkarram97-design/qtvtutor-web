import AnimatedMark from "@/components/ui/AnimatedMark";

// Route-change loader: the QTV mark draws in, then breathes.
export default function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-sage">
      <div className="flex flex-col items-center gap-4">
        <AnimatedMark mode="mount" className="h-14 w-[72px] animate-pulse motion-reduce:animate-none" />
        <p className="text-mist">Loading…</p>
      </div>
    </div>
  );
}

import { site } from "@/lib/site";

export function CareNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-muted ${className}`}>
      {site.name} organises everyday care by concern. It does not diagnose or treat skin or hair
      conditions. See a dermatologist for symptoms that persist, spread, hurt, or suddenly change.
    </p>
  );
}

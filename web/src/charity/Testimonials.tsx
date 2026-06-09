import { QuoteIcon } from "lucide-react";
import { TESTIMONIALS } from "@/charity/constants";
import SectionHeading from "@/charity/SectionHeading";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
}

const Testimonials = ({ className }: Props) => {
  return (
    <section className={cn("w-full", className)}>
      <SectionHeading title="Voices from Our Community" subtitle="What families, volunteers, and supporters say about Sanskriti Harrow" />
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item, index) => (
          <blockquote
            key={item.author}
            className={cn(
              "charity-rangoli-border charity-card-shine relative flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm",
              `charity-animate-fade-up charity-animate-fade-up-delay-${index + 1}`,
            )}
          >
            <QuoteIcon className="mb-3 size-8 text-primary/40" />
            <p className="flex-1 text-sm leading-relaxed text-foreground/90">&ldquo;{item.quote}&rdquo;</p>
            <footer className="mt-4 border-t border-border/50 pt-4">
              <cite className="not-italic">
                <span className="font-semibold text-foreground">{item.author}</span>
                <span className="block text-xs text-muted-foreground">{item.role}</span>
              </cite>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/charity/SectionHeading";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import { FESTIVALS } from "./constants";

interface Props {
  className?: string;
  compact?: boolean;
}

const FestivalShowcase = ({ className, compact = false }: Props) => {
  return (
    <section className={cn("w-full", className)}>
      {!compact && <SectionHeading title="Our Festivals" subtitle="Celebrating Hindu heritage across Harrow's communities" />}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FESTIVALS.map((festival, index) => (
          <Link
            key={festival.id}
            to={`${ROUTES.PAST_EVENTS}?filter=${encodeURIComponent(`tagSearch:${festival.tag}`)}`}
            className={cn(
              "charity-card-shine group relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl",
              `charity-animate-fade-up charity-animate-fade-up-delay-${index + 1}`,
            )}
          >
            <div className="relative h-44 overflow-hidden sm:h-48">
              <img
                src={festival.imageUrl}
                alt={festival.imageAlt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "imagePosition" in festival ? festival.imagePosition : "center" }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-60 mix-blend-overlay" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className={cn("mb-2 h-0.5 w-10 rounded-full bg-gradient-to-r opacity-90", festival.gradient)} />
                <h3 className="charity-heading text-xl font-bold text-white drop-shadow-sm sm:text-2xl">{festival.name}</h3>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">{festival.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all group-hover:gap-2.5">
                View highlights
                <ArrowRightIcon className="size-4" />
              </span>
              <p className="mt-3 text-[10px] text-muted-foreground/60">Photo: {festival.imageCredit}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FestivalShowcase;

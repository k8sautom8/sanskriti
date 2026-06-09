import { ExternalLinkIcon, HeartIcon, MapPinIcon, SparklesIcon } from "lucide-react";
import { Link } from "react-router-dom";
import CharityPageShell from "@/charity/CharityPageShell";
import { CHARITY_MISSION, CHARITY_NAME, CHARITY_TAGLINE, IMPACT_STATS } from "@/charity/constants";
import FestivalShowcase from "@/charity/FestivalShowcase";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/router/routes";

const VALUES = [
  {
    title: "Cultural Preservation",
    description: "Keeping Hindu traditions, rituals, and arts alive for current and future generations in Harrow.",
  },
  {
    title: "Community Unity",
    description: "Bringing together families of all backgrounds to celebrate, learn, and grow as one community.",
  },
  {
    title: "Charitable Giving",
    description: "Supporting local causes, youth programmes, and families in need through festival proceeds and donations.",
  },
  {
    title: "Inclusive Celebration",
    description: "Welcoming everyone to experience the joy, colour, and spirituality of Hindu festivals.",
  },
] as const;

const About = () => {
  return (
    <CharityPageShell>
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 px-6 py-12 text-white sm:px-10 sm:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
        <div className="relative max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm">
            <SparklesIcon className="size-4" />
            Registered Charity
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{CHARITY_NAME}</h1>
          <p className="mt-4 text-lg text-white/90 sm:text-xl">{CHARITY_TAGLINE}</p>
        </div>
      </div>

      {/* Mission */}
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{CHARITY_MISSION}</p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            From the vibrant colours of Holi to the devotional spirit of Ganpati and the luminous beauty of Diwali, we create experiences
            that connect people to their roots while welcoming the wider Harrow community.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPinIcon className="size-4 text-primary" />
            Serving Harrow and surrounding London communities
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm">
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="mt-16">
        <h2 className="mb-8 text-2xl font-bold text-foreground">What We Stand For</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {VALUES.map((value) => (
            <div key={value.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Festivals */}
      <div className="mt-16">
        <FestivalShowcase />
      </div>

      {/* CTA */}
      <div className="mt-16 rounded-2xl border border-border bg-muted/30 p-8 text-center">
        <HeartIcon className="mx-auto size-10 text-primary" />
        <h3 className="mt-4 text-xl font-semibold text-foreground">Join our journey</h3>
        <p className="mt-2 text-muted-foreground">Explore our stories, attend upcoming events, or support our charitable work.</p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link to={ROUTES.GET_INVOLVED}>Get Involved</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to={ROUTES.STORIES}>
              View Stories
              <ExternalLinkIcon className="size-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </CharityPageShell>
  );
};

export default About;

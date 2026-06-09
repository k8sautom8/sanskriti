import { ArrowRightIcon, CalendarIcon, HeartIcon, SparklesIcon, UsersIcon } from "lucide-react";
import { Link } from "react-router-dom";
import AdminPostHint from "@/charity/AdminPostHint";
import { buildPublicEventFilter, CHARITY_DOMAIN, CHARITY_NAME, CHARITY_TAGLINE, EVENT_TAGS, IMPACT_STATS } from "@/charity/constants";
import EventFeed from "@/charity/EventFeed";
import FestivalShowcase from "@/charity/FestivalShowcase";
import HeroDecorations from "@/charity/HeroDecorations";
import SectionHeading from "@/charity/SectionHeading";
import Testimonials from "@/charity/Testimonials";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/router/routes";

const PILLARS = [
  {
    icon: CalendarIcon,
    title: "Organise Festivals",
    description: "Holi, Ganpati, Diwali and more — bringing Hindu traditions alive for families across Harrow.",
    accent: "from-amber-500/10 to-orange-500/5",
  },
  {
    icon: UsersIcon,
    title: "Build Community",
    description: "Connecting generations through culture, music, dance, and shared celebration.",
    accent: "from-orange-500/10 to-red-500/5",
  },
  {
    icon: HeartIcon,
    title: "Give Back",
    description: "Charitable campaigns supporting local causes and preserving our cultural heritage.",
    accent: "from-red-500/10 to-amber-500/5",
  },
] as const;

const Landing = () => {
  const recentHighlightsFilter = buildPublicEventFilter([EVENT_TAGS.PAST, EVENT_TAGS.HIGHLIGHT]);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="charity-hero-bg relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50/80 to-red-50/60 dark:from-amber-950/30 dark:via-orange-950/20 dark:to-red-950/20">
        <HeroDecorations />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <div className="charity-animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary shadow-sm">
              <SparklesIcon className="size-4" />
              Hindu festivals &amp; community in Harrow
            </div>
            <h1 className="charity-animate-fade-up charity-animate-fade-up-delay-1 charity-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Welcome to <span className="charity-gradient-text">{CHARITY_NAME}</span>
            </h1>
            <p className="charity-animate-fade-up charity-animate-fade-up-delay-2 mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {CHARITY_TAGLINE}
            </p>
            <p className="charity-animate-fade-up charity-animate-fade-up-delay-2 mt-2 text-sm text-muted-foreground/80">
              {CHARITY_DOMAIN}
            </p>
            <div className="charity-animate-fade-up charity-animate-fade-up-delay-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="gap-2 px-8 shadow-lg shadow-primary/20">
                <Link to={ROUTES.STORIES}>
                  Explore Stories
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 border-primary/30 px-8">
                <Link to={ROUTES.GET_INVOLVED}>
                  <HeartIcon className="size-4" />
                  Support Our Cause
                </Link>
              </Button>
            </div>
          </div>

          {/* Impact stats */}
          <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {IMPACT_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`charity-rangoli-border charity-animate-fade-up charity-animate-fade-up-delay-${index + 1} rounded-2xl border border-border/50 bg-card/70 px-4 py-6 text-center shadow-sm backdrop-blur-sm transition-transform hover:scale-105`}
              >
                <p className="charity-heading text-2xl font-bold text-primary sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission pillars */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading title="What We Do" subtitle="Bringing Hindu culture to life across Harrow's neighbourhoods" />
        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.title}
              className={`charity-card-shine charity-animate-fade-up charity-animate-fade-up-delay-${index + 1} rounded-2xl border border-border/70 bg-gradient-to-br ${pillar.accent} p-7 shadow-sm`}
            >
              <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary shadow-inner">
                <pillar.icon className="size-7" />
              </div>
              <h3 className="charity-heading text-xl font-semibold text-foreground">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Festivals */}
      <section className="bg-muted/25 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <FestivalShowcase />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Testimonials />
      </section>

      {/* Recent highlights preview */}
      <section className="bg-muted/20 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="charity-section-divider mb-4" />
              <h2 className="charity-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Recent Highlights</h2>
              <p className="mt-2 text-muted-foreground">Moments from our community celebrations</p>
            </div>
            <Button asChild variant="outline" className="border-primary/30">
              <Link to={ROUTES.STORIES}>View all stories</Link>
            </Button>
          </div>
          <AdminPostHint />
          <EventFeed filter={recentHighlightsFilter} showAdminEditor={false} />
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 px-4 py-20 sm:px-6">
        <div className="absolute inset-0 charity-pattern-dots opacity-20" />
        <div className="relative mx-auto max-w-3xl text-center text-white">
          <h2 className="charity-heading text-3xl font-bold sm:text-4xl">Be part of something beautiful</h2>
          <p className="mt-5 text-lg text-white/90">
            Join thousands of families celebrating culture, giving back, and building a stronger Harrow community together.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="gap-2 px-8 shadow-lg">
              <Link to={ROUTES.UPCOMING_EVENTS}>
                <CalendarIcon className="size-4" />
                See Upcoming Events
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 px-8 text-white hover:bg-white/20 hover:text-white"
            >
              <Link to={ROUTES.GET_INVOLVED}>Volunteer Today</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;

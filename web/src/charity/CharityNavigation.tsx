import { HeartIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import UserMenu from "@/components/UserMenu";
import { Button } from "@/components/ui/button";
import useCurrentUser from "@/hooks/useCurrentUser";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import CharityLogo from "./CharityLogo";

interface NavItem {
  path: string;
  label: string;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { path: ROUTES.HOME, label: "Home", end: true },
  { path: ROUTES.STORIES, label: "Stories" },
  { path: ROUTES.UPCOMING_EVENTS, label: "Upcoming" },
  { path: ROUTES.PAST_EVENTS, label: "Past Events" },
  { path: ROUTES.CAMPAIGNS, label: "Campaigns" },
  { path: ROUTES.ABOUT, label: "About" },
  { path: ROUTES.GET_INVOLVED, label: "Get Involved" },
];

const CharityNavigation = () => {
  const currentUser = useCurrentUser();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-lg transition-shadow duration-300",
        scrolled ? "border-border/80 shadow-sm" : "border-border/40",
      )}
    >
      <div className="mx-auto flex h-14 items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:max-w-7xl">
        <NavLink to={ROUTES.HOME} viewTransition className="min-w-0 shrink">
          <CharityLogo />
        </NavLink>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              viewTransition
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive ? "bg-primary/10 font-semibold text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild size="sm" className="hidden gap-1.5 shadow-sm md:inline-flex">
            <NavLink to={ROUTES.GET_INVOLVED}>
              <HeartIcon className="size-4" />
              <span className="hidden xl:inline">Support Us</span>
              <span className="xl:hidden">Support</span>
            </NavLink>
          </Button>

          {currentUser ? (
            <UserMenu />
          ) : (
            <Button asChild variant="outline" size="sm" className="min-w-[4.5rem]">
              <NavLink to={ROUTES.AUTH}>Sign In</NavLink>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default CharityNavigation;

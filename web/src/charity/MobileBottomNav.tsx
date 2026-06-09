import { CalendarIcon, HeartIcon, HomeIcon, MenuIcon, NewspaperIcon } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import useCurrentUser from "@/hooks/useCurrentUser";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import CharityLogo from "./CharityLogo";

const PRIMARY_ITEMS = [
  { path: ROUTES.HOME, label: "Home", icon: HomeIcon, end: true },
  { path: ROUTES.STORIES, label: "Stories", icon: NewspaperIcon },
  { path: ROUTES.UPCOMING_EVENTS, label: "Events", icon: CalendarIcon },
  { path: ROUTES.GET_INVOLVED, label: "Support", icon: HeartIcon },
] as const;

const MORE_ITEMS = [
  { path: ROUTES.PAST_EVENTS, label: "Past Events" },
  { path: ROUTES.CAMPAIGNS, label: "Campaigns" },
  { path: ROUTES.ABOUT, label: "About" },
] as const;

const MobileBottomNav = () => {
  const currentUser = useCurrentUser();
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <nav
      className="charity-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/95 backdrop-blur-lg lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex h-16 max-w-lg items-stretch justify-around px-1">
        {PRIMARY_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={"end" in item ? item.end : false}
            viewTransition
            className={({ isActive }) =>
              cn(
                "flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[10px] font-medium transition-colors",
                isActive ? "text-primary" : "text-muted-foreground",
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-xl transition-colors",
                    isActive ? "bg-primary/12 text-primary" : "text-muted-foreground",
                  )}
                >
                  <item.icon className="size-5" strokeWidth={isActive ? 2.25 : 2} />
                </span>
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}

        <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[10px] font-medium text-muted-foreground"
              aria-label="More pages"
            >
              <span className="flex size-9 items-center justify-center rounded-xl">
                <MenuIcon className="size-5" />
              </span>
              <span>More</span>
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-2xl px-4 pb-8">
            <SheetHeader className="text-left">
              <SheetTitle>
                <CharityLogo size="sm" />
              </SheetTitle>
            </SheetHeader>
            <div className="mt-4 grid gap-1">
              {MORE_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMoreOpen(false)}
                  viewTransition
                  className={({ isActive }) =>
                    cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              {!currentUser && (
                <NavLink
                  to={ROUTES.AUTH}
                  onClick={() => setMoreOpen(false)}
                  viewTransition
                  className="rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-muted"
                >
                  Sign In
                </NavLink>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default MobileBottomNav;

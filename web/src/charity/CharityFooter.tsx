import { ExternalLinkIcon, HeartIcon, MailIcon, MapPinIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/router/routes";
import CharityLogo from "./CharityLogo";
import { CHARITY_DOMAIN, CHARITY_EMAIL, CHARITY_MISSION, CHARITY_NAME, CHARITY_URL } from "./constants";

const CharityFooter = () => {
  return (
    <footer className="mt-auto border-t border-border bg-gradient-to-b from-muted/20 to-muted/40 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <CharityLogo />
            <p className="text-sm leading-relaxed text-muted-foreground">{CHARITY_MISSION}</p>
            <a
              href={CHARITY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              {CHARITY_DOMAIN}
              <ExternalLinkIcon className="size-3.5" />
            </a>
          </div>

          <div>
            <h3 className="charity-heading mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Explore</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to={ROUTES.STORIES} className="transition-colors hover:text-primary">
                  Event Stories
                </Link>
              </li>
              <li>
                <Link to={ROUTES.UPCOMING_EVENTS} className="transition-colors hover:text-primary">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PAST_EVENTS} className="transition-colors hover:text-primary">
                  Past Events
                </Link>
              </li>
              <li>
                <Link to={ROUTES.CAMPAIGNS} className="transition-colors hover:text-primary">
                  Campaigns
                </Link>
              </li>
              <li>
                <Link to={ROUTES.ABOUT} className="transition-colors hover:text-primary">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="charity-heading mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Harrow, London, United Kingdom</span>
              </li>
              <li className="flex items-center gap-2">
                <MailIcon className="size-4 shrink-0 text-primary" />
                <a href={`mailto:${CHARITY_EMAIL}`} className="transition-colors hover:text-primary">
                  {CHARITY_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <HeartIcon className="size-4 shrink-0 text-primary" />
                <Link to={ROUTES.GET_INVOLVED} className="transition-colors hover:text-primary">
                  Volunteer or Donate
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {CHARITY_NAME} ·{" "}
            <a href={CHARITY_URL} className="hover:text-primary transition-colors">
              {CHARITY_DOMAIN}
            </a>{" "}
            · Registered charity
          </p>
        </div>
      </div>
    </footer>
  );
};

export default CharityFooter;

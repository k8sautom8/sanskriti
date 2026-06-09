import { HeartIcon, TargetIcon } from "lucide-react";
import { Link } from "react-router-dom";
import AdminPostHint from "@/charity/AdminPostHint";
import CharityPageShell from "@/charity/CharityPageShell";
import { buildPublicEventFilter, EVENT_TAGS } from "@/charity/constants";
import EventFeed from "@/charity/EventFeed";
import PageHeader from "@/charity/PageHeader";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/router/routes";

const Campaigns = () => {
  const filter = buildPublicEventFilter([EVENT_TAGS.CAMPAIGN]);

  return (
    <CharityPageShell>
      <PageHeader
        title="Charity Campaigns"
        description="Support our initiatives that give back to the Harrow community and preserve Hindu cultural heritage."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <div className="charity-card-shine rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
          <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <TargetIcon className="size-6" />
          </div>
          <h3 className="charity-heading text-lg font-semibold text-foreground">Festival Fundraising</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Help us organise larger, more inclusive celebrations for families across Harrow.
          </p>
        </div>
        <div className="charity-card-shine rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
          <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <HeartIcon className="size-6" />
          </div>
          <h3 className="charity-heading text-lg font-semibold text-foreground">Community Support</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Donations fund cultural education, youth programmes, and local charitable causes.
          </p>
        </div>
      </div>

      <div className="mb-10 flex justify-center">
        <Button asChild size="lg" className="h-12 gap-2 px-8 shadow-md">
          <Link to={ROUTES.GET_INVOLVED}>
            <HeartIcon className="size-4" />
            Donate or Volunteer
          </Link>
        </Button>
      </div>

      <AdminPostHint />
      <EventFeed
        filter={filter}
        emptyTitle="No active campaigns"
        emptyDescription="Fundraising and community support campaigns will be announced here. Your generosity makes every festival possible."
      />
    </CharityPageShell>
  );
};

export default Campaigns;

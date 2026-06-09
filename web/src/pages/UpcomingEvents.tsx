import { CalendarIcon } from "lucide-react";
import AdminPostHint from "@/charity/AdminPostHint";
import CharityPageShell from "@/charity/CharityPageShell";
import { buildPublicEventFilter, EVENT_TAGS } from "@/charity/constants";
import EventFeed from "@/charity/EventFeed";
import PageHeader from "@/charity/PageHeader";

const UpcomingEvents = () => {
  const filter = buildPublicEventFilter([EVENT_TAGS.UPCOMING]);

  return (
    <CharityPageShell>
      <PageHeader
        title="Upcoming Events"
        description="Mark your calendar for our next celebrations. Follow along and join us in bringing Hindu festivals to life in Harrow."
      />

      <div className="mb-8 flex items-start gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <CalendarIcon className="size-6" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Stay connected</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Sign in to receive updates and engage with our community. Like and comment on upcoming event announcements to show your support.
          </p>
        </div>
      </div>

      <AdminPostHint />
      <EventFeed
        filter={filter}
        emptyTitle="No upcoming events posted"
        emptyDescription="New festival dates and announcements will be shared here soon. Visit again or explore our past celebrations."
      />
    </CharityPageShell>
  );
};

export default UpcomingEvents;

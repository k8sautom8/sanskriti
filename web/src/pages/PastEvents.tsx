import { useMemo } from "react";
import AdminPostHint from "@/charity/AdminPostHint";
import CharityPageShell from "@/charity/CharityPageShell";
import { buildPublicEventFilter, EVENT_TAGS, FESTIVAL_TAGS } from "@/charity/constants";
import EventFeed from "@/charity/EventFeed";
import FestivalShowcase from "@/charity/FestivalShowcase";
import PageHeader from "@/charity/PageHeader";
import { Button } from "@/components/ui/button";
import { useMemoFilterContext } from "@/contexts/MemoFilterContext";
import { cn } from "@/lib/utils";

const PAST_EVENT_TAGS = [EVENT_TAGS.PAST, EVENT_TAGS.HIGHLIGHT, ...Object.values(FESTIVAL_TAGS)];

const PastEvents = () => {
  const { filters, addFilter, removeFiltersByFactor } = useMemoFilterContext();

  const activeFestivalTag = filters.find((f) => f.factor === "tagSearch")?.value;

  const filter = useMemo(() => {
    const baseFilter = buildPublicEventFilter(PAST_EVENT_TAGS);
    if (activeFestivalTag) {
      return `${baseFilter} && tag in [${JSON.stringify(activeFestivalTag)}]`;
    }
    return baseFilter;
  }, [activeFestivalTag]);

  const handleFestivalFilter = (tag: string | null) => {
    removeFiltersByFactor("tagSearch");
    if (tag) {
      addFilter({ factor: "tagSearch", value: tag });
    }
  };

  return (
    <CharityPageShell>
      <PageHeader
        title="Past Events"
        description="Relive the magic of our previous celebrations — Holi colours, Ganpati processions, Diwali lights, and more."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        <Button
          size="default"
          className="h-10 min-w-[5.5rem] capitalize"
          variant={!activeFestivalTag ? "default" : "outline"}
          onClick={() => handleFestivalFilter(null)}
        >
          All Events
        </Button>
        {Object.values(FESTIVAL_TAGS).map((tag) => (
          <Button
            key={tag}
            size="default"
            className={cn("h-10 min-w-[5.5rem] capitalize")}
            variant={activeFestivalTag === tag ? "default" : "outline"}
            onClick={() => handleFestivalFilter(tag)}
          >
            {tag}
          </Button>
        ))}
      </div>

      <div className="mb-12">
        <FestivalShowcase compact />
      </div>

      <AdminPostHint />
      <EventFeed
        filter={filter}
        emptyTitle="No past event highlights yet"
        emptyDescription="Photos and stories from our celebrations will be archived here. Check back after our next festival."
      />
    </CharityPageShell>
  );
};

export default PastEvents;

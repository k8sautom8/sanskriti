import AdminPostHint from "@/charity/AdminPostHint";
import CharityPageShell from "@/charity/CharityPageShell";
import { ALL_EVENT_TAGS, buildPublicEventFilter } from "@/charity/constants";
import EventFeed from "@/charity/EventFeed";
import PageHeader from "@/charity/PageHeader";

const Stories = () => {
  const filter = buildPublicEventFilter(ALL_EVENT_TAGS);

  return (
    <CharityPageShell>
      <PageHeader
        title="Community Stories"
        description="Event highlights, photos, and memories shared by our team. Sign in to like and comment on the stories you love."
      />
      <AdminPostHint />
      <EventFeed
        filter={filter}
        emptyTitle="No stories yet"
        emptyDescription="When our team shares event highlights and photos, they will appear here. Follow us and check upcoming events."
      />
    </CharityPageShell>
  );
};

export default Stories;

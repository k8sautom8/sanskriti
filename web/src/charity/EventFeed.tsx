import JoinCommunityBanner from "@/charity/JoinCommunityBanner";
import EventFeedEmpty from "@/charity/StoryEmptyState";
import MemoView from "@/components/MemoView";
import PagedMemoList from "@/components/PagedMemoList";
import { useMemoSorting } from "@/hooks";
import useCurrentUser from "@/hooks/useCurrentUser";
import { State } from "@/types/proto/api/v1/common_pb";
import type { Memo } from "@/types/proto/api/v1/memo_service_pb";
import { isSuperUser } from "@/utils/user";

interface Props {
  filter?: string;
  showAdminEditor?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

const EventFeed = ({ filter, showAdminEditor = true, emptyTitle, emptyDescription }: Props) => {
  const currentUser = useCurrentUser();
  const isAdmin = isSuperUser(currentUser);

  const { listSort, orderBy } = useMemoSorting({
    pinnedFirst: true,
    state: State.NORMAL,
  });

  return (
    <div className="mx-auto w-full max-w-2xl">
      <JoinCommunityBanner />
      <PagedMemoList
        renderer={(memo: Memo) => (
          <MemoView
            key={`${memo.name}-${memo.updateTime}`}
            memo={memo}
            showCreator
            showVisibility={isAdmin}
            compact
            className="charity-story-card mb-4 !rounded-2xl !border-border/80 !px-5 !py-4"
          />
        )}
        listSort={listSort}
        orderBy={orderBy}
        filter={filter}
        showCreator
        showMemoEditor={showAdminEditor && isAdmin}
        showFilters={false}
        showBackToTop={false}
        emptySlot={<EventFeedEmpty title={emptyTitle} description={emptyDescription} />}
      />
    </div>
  );
};

export default EventFeed;

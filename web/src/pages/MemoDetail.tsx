import { Code, ConnectError } from "@connectrpc/connect";
import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import CharityPageShell from "@/charity/CharityPageShell";
import MemoDetailSkeleton from "@/charity/MemoDetailSkeleton";
import StoryBackBar from "@/charity/StoryBackBar";
import MemoCommentSection from "@/components/MemoCommentSection";
import { MentionResolutionProvider } from "@/components/MemoContent/MentionResolutionContext";
import { MemoDetailSidebar } from "@/components/MemoDetailSidebar";
import MemoView from "@/components/MemoView";
import { memoNamePrefix } from "@/helpers/resource-names";
import useMediaQuery from "@/hooks/useMediaQuery";
import useMemoDetailError from "@/hooks/useMemoDetailError";
import { useMemo, useMemoComments } from "@/hooks/useMemoQueries";
import { useSharedMemo, withShareAttachmentLinks } from "@/hooks/useMemoShareQueries";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/router/routes";
import type { Attachment } from "@/types/proto/api/v1/attachment_service_pb";

const MemoDetail = () => {
  const md = useMediaQuery("md");
  const [shareImageDialogOpen, setShareImageDialogOpen] = useState(false);
  const params = useParams();
  const location = useLocation();
  const { state: locationState, hash } = location;

  const shareToken = params.token;
  const isShareMode = !!shareToken;

  const memoNameFromParams = params.uid ? `${memoNamePrefix}${params.uid}` : "";
  const {
    data: memoFromDirect,
    error: directError,
    isLoading: directLoading,
  } = useMemo(memoNameFromParams, { enabled: !isShareMode && !!memoNameFromParams });
  const { data: memoFromShare, error: shareError, isLoading: shareLoading } = useSharedMemo(shareToken ?? "", { enabled: isShareMode });

  const memo = isShareMode ? memoFromShare : memoFromDirect;
  const error = isShareMode ? shareError : directError;
  const isLoading = isShareMode ? shareLoading : directLoading;
  const memoName = memo?.name ?? memoNameFromParams;
  const backTo = (locationState?.from as string | undefined) || ROUTES.STORIES;

  useMemoDetailError({
    error: error as Error | null,
  });

  const { data: parentMemo } = useMemo(memo?.parent || "", {
    enabled: !!memo?.parent,
  });

  const { data: commentsResponse } = useMemoComments(memoName, {
    enabled: !!memo,
  });
  const comments = commentsResponse?.memos || [];

  useEffect(() => {
    if (!hash || comments.length === 0) return;
    const el = document.getElementById(hash.slice(1));
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [hash, comments]);

  if (isShareMode) {
    const isNotFound = error instanceof ConnectError && (error.code === Code.NotFound || error.code === Code.Unauthenticated);
    if (isNotFound || (!isLoading && !memo)) {
      return <Navigate to="/404" replace />;
    }
  }

  if (isLoading || !memo) {
    return <MemoDetailSkeleton className="py-8" />;
  }

  const displayMemo = isShareMode
    ? { ...memo, attachments: withShareAttachmentLinks(memo.attachments as Attachment[], shareToken!) }
    : memo;
  const mentionResolutionContents = [displayMemo.content, ...comments.map((comment) => comment.content)];

  return (
    <CharityPageShell narrow noPadding className="py-6 sm:py-10">
      <StoryBackBar memo={displayMemo} backTo={backTo} onShareImageOpen={() => setShareImageDialogOpen(true)} />

      <MentionResolutionProvider contents={mentionResolutionContents}>
        <div className={cn("flex w-full flex-row items-start justify-start gap-6")}>
          <div className="w-full min-w-0 md:w-[calc(100%-15rem)]">
            {parentMemo && (
              <div className="mb-3 inline-block w-auto max-w-full">
                <Link
                  className="flex w-auto max-w-xs flex-row flex-nowrap items-center rounded-xl border border-border bg-muted/30 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/50"
                  to={`/${parentMemo.name}`}
                  state={locationState}
                  viewTransition
                >
                  <span className="truncate">{parentMemo.content}</span>
                </Link>
              </div>
            )}
            <MemoView
              key={`${displayMemo.name}-${displayMemo.updateTime}`}
              memo={displayMemo}
              compact={false}
              parentPage={backTo}
              shareImageDialogOpen={shareImageDialogOpen}
              showCreator
              showVisibility={false}
              showPinned
              className="charity-story-card !rounded-2xl !px-5 !py-5"
              onShareImageDialogOpenChange={setShareImageDialogOpen}
            />
            <MemoCommentSection memo={displayMemo} comments={comments} parentPage={backTo} />
          </div>
          {md && (
            <div className="sticky top-20 h-full w-56 shrink-0">
              <MemoDetailSidebar className="py-2" memo={displayMemo} onShareImageOpen={() => setShareImageDialogOpen(true)} />
            </div>
          )}
        </div>
      </MentionResolutionProvider>
    </CharityPageShell>
  );
};

export default MemoDetail;

import { ArrowLeftIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { MemoDetailSidebarDrawer } from "@/components/MemoDetailSidebar";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/router/routes";
import type { Memo } from "@/types/proto/api/v1/memo_service_pb";

interface Props {
  memo: Memo;
  backTo?: string;
  backLabel?: string;
  onShareImageOpen?: () => void;
}

const StoryBackBar = ({ memo, backTo = ROUTES.STORIES, backLabel = "Back to Stories", onShareImageOpen }: Props) => {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <Button asChild variant="ghost" size="sm" className="-ml-2 gap-1.5 text-muted-foreground hover:text-foreground">
        <Link to={backTo} viewTransition>
          <ArrowLeftIcon className="size-4" />
          <span className="hidden sm:inline">{backLabel}</span>
          <span className="sm:hidden">Back</span>
        </Link>
      </Button>
      <MemoDetailSidebarDrawer memo={memo} onShareImageOpen={onShareImageOpen} />
    </div>
  );
};

export default StoryBackBar;

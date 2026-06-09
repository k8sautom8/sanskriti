import { HeartIcon, MessageCircleIcon, SparklesIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import useCurrentUser from "@/hooks/useCurrentUser";
import { ROUTES } from "@/router/routes";

const JoinCommunityBanner = () => {
  const currentUser = useCurrentUser();

  if (currentUser) {
    return null;
  }

  return (
    <div className="charity-rangoli-border mb-8 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-amber-50/50 to-orange-50/50 p-6 dark:from-primary/10 dark:via-amber-950/20 dark:to-orange-950/20">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <SparklesIcon className="size-6" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Join our community</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in to like stories, leave comments, and stay connected with Sanskriti Harrow events.
            </p>
            <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <HeartIcon className="size-3.5 text-primary" />
                Like posts
              </span>
              <span className="flex items-center gap-1">
                <MessageCircleIcon className="size-3.5 text-primary" />
                Comment
              </span>
            </div>
          </div>
        </div>
        <Button asChild className="shrink-0 shadow-sm">
          <Link to={ROUTES.AUTH}>Sign in free</Link>
        </Button>
      </div>
    </div>
  );
};

export default JoinCommunityBanner;

import { CameraIcon, SparklesIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/router/routes";

interface Props {
  title?: string;
  description?: string;
  showUpcomingLink?: boolean;
}

const StoryEmptyState = ({
  title = "Stories coming soon",
  description = "Our team will share event highlights and photos here. Check back after our next celebration, or browse upcoming events.",
  showUpcomingLink = true,
}: Props) => {
  return (
    <div className="charity-rangoli-border flex flex-col items-center rounded-2xl border border-dashed border-border/80 bg-muted/20 px-6 py-14 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <CameraIcon className="size-8" />
      </div>
      <h3 className="charity-heading text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
      {showUpcomingLink && (
        <Button asChild className="mt-6 gap-2" variant="outline">
          <Link to={ROUTES.UPCOMING_EVENTS}>
            <SparklesIcon className="size-4" />
            View upcoming events
          </Link>
        </Button>
      )}
    </div>
  );
};

export default StoryEmptyState;

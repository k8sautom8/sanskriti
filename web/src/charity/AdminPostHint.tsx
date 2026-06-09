import { InfoIcon } from "lucide-react";
import useCurrentUser from "@/hooks/useCurrentUser";
import { isSuperUser } from "@/utils/user";

const AdminPostHint = () => {
  const currentUser = useCurrentUser();

  if (!isSuperUser(currentUser)) {
    return null;
  }

  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
      <InfoIcon className="mt-0.5 size-4 shrink-0 text-primary" />
      <div>
        <p className="font-medium text-foreground">Admin posting guide</p>
        <p className="mt-1">
          Share event highlights with photos using tags: <code className="rounded bg-muted px-1.5 py-0.5 text-xs">past-event</code>,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">upcoming</code>,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">campaign</code>, or festival tags like{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">holi</code>,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">diwali</code>,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">ganpati</code>. Set visibility to <strong>Public</strong>.
        </p>
      </div>
    </div>
  );
};

export default AdminPostHint;

import { HandHeartIcon, HeartIcon, MailIcon, UsersIcon } from "lucide-react";
import { Link } from "react-router-dom";
import CharityPageShell from "@/charity/CharityPageShell";
import { CHARITY_EMAIL, CHARITY_NAME } from "@/charity/constants";
import PageHeader from "@/charity/PageHeader";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/router/routes";

const WAYS_TO_HELP = [
  {
    icon: HeartIcon,
    title: "Make a Donation",
    description:
      "Every contribution helps us organise festivals, support local families, and keep Hindu traditions alive for future generations.",
    action: "Contact us to donate",
    subject: "Donation Enquiry",
  },
  {
    icon: HandHeartIcon,
    title: "Volunteer Your Time",
    description:
      "From event setup to cultural performances, our volunteers are the heart of every celebration. No experience needed — just enthusiasm!",
    action: "Become a volunteer",
    subject: "Volunteer Application",
  },
  {
    icon: UsersIcon,
    title: "Spread the Word",
    description: "Share our stories, invite friends and family to events, and help grow our vibrant Harrow community.",
    action: "Browse stories",
    internal: true as const,
    href: ROUTES.STORIES,
  },
] as const;

const GetInvolved = () => {
  return (
    <CharityPageShell>
      <PageHeader
        title="Get Involved"
        description={`Your support powers everything ${CHARITY_NAME} does. Whether you donate, volunteer, or simply share our story — you make a difference.`}
      />

      <div className="grid gap-6 md:grid-cols-3">
        {WAYS_TO_HELP.map((way, index) => (
          <div
            key={way.title}
            className={`charity-card-shine charity-rangoli-border charity-animate-fade-up charity-animate-fade-up-delay-${index + 1} flex flex-col rounded-2xl border border-border/70 bg-card p-7 shadow-sm`}
          >
            <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <way.icon className="size-7" />
            </div>
            <h3 className="charity-heading text-xl font-semibold text-foreground">{way.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{way.description}</p>
            <div className="mt-6">
              {"internal" in way && way.internal ? (
                <Button asChild variant="outline" className="w-full border-primary/30">
                  <Link to={way.href}>{way.action}</Link>
                </Button>
              ) : (
                <Button asChild variant="outline" className="w-full border-primary/30">
                  <a href={`mailto:${CHARITY_EMAIL}?subject=${encodeURIComponent("subject" in way ? way.subject : "Enquiry")}`}>
                    {way.action}
                  </a>
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="charity-rangoli-border mt-14 rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-10 text-center dark:from-amber-950/30 dark:via-orange-950/20 dark:to-red-950/20">
        <MailIcon className="mx-auto size-12 text-primary" />
        <h3 className="charity-heading mt-5 text-2xl font-semibold text-foreground">Questions? We&apos;d love to hear from you.</h3>
        <p className="mt-3 text-muted-foreground">Reach out to our team for donations, partnerships, or volunteering opportunities.</p>
        <Button asChild size="lg" className="mt-8 gap-2 shadow-md">
          <a href={`mailto:${CHARITY_EMAIL}`}>
            <MailIcon className="size-4" />
            {CHARITY_EMAIL}
          </a>
        </Button>
      </div>
    </CharityPageShell>
  );
};

export default GetInvolved;

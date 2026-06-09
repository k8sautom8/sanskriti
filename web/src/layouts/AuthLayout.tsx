import { Link, Outlet } from "react-router-dom";
import CharityLogo from "@/charity/CharityLogo";
import { CHARITY_TAGLINE } from "@/charity/constants";
import { ROUTES } from "@/router/routes";

const AuthLayout = () => {
  return (
    <div className="flex min-h-svh w-full flex-col bg-gradient-to-b from-amber-50/60 via-background to-background">
      <div className="px-4 py-5 sm:px-6 sm:py-6">
        <Link to={ROUTES.HOME} viewTransition>
          <CharityLogo />
        </Link>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center px-4 pb-10">
        <div className="charity-auth-card">
          <Outlet />
        </div>
        <p className="mt-6 max-w-xs text-center text-xs text-muted-foreground">{CHARITY_TAGLINE}</p>
      </div>
    </div>
  );
};

export default AuthLayout;

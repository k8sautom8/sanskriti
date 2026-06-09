import { Outlet } from "react-router-dom";
import CharityFooter from "@/charity/CharityFooter";
import CharityNavigation from "@/charity/CharityNavigation";
import MobileBottomNav from "@/charity/MobileBottomNav";
import ScrollToTop from "@/charity/ScrollToTop";

const CharityLayout = () => {
  return (
    <div className="flex min-h-svh w-full flex-col">
      <CharityNavigation />
      <main className="charity-layout-main flex-1">
        <Outlet />
      </main>
      <CharityFooter />
      <MobileBottomNav />
      <ScrollToTop />
    </div>
  );
};

export default CharityLayout;

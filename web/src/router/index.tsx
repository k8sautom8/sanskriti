import { lazy } from "react";
import { createBrowserRouter, Navigate, type RouteObject } from "react-router-dom";
import App from "@/App";
import { ChunkLoadErrorFallback } from "@/components/ErrorBoundary";
import AuthLayout from "@/layouts/AuthLayout";
import CharityLayout from "@/layouts/CharityLayout";
import MainLayout from "@/layouts/MainLayout";
import RootLayout from "@/layouts/RootLayout";
import { RequireAuthRoute, RequireGuestRoute } from "./guards";
import { ROUTES } from "./routes";

// Wrap lazy imports to auto-reload on chunk load failure (e.g., after redeployment).
function lazyWithReload<T extends React.ComponentType>(factory: () => Promise<{ default: T }>) {
  return lazy(() =>
    factory().catch((error) => {
      const isChunkError =
        error?.message?.includes("Failed to fetch dynamically imported module") ||
        error?.message?.includes("Importing a module script failed");
      const reloadKey = "chunk-reload";
      if (isChunkError && !sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, "1");
        window.location.reload();
      }
      throw error;
    }),
  );
}

const AdminSignIn = lazyWithReload(() => import("@/pages/AdminSignIn"));
const About = lazyWithReload(() => import("@/pages/About"));
const Archived = lazyWithReload(() => import("@/pages/Archived"));
const AuthCallback = lazyWithReload(() => import("@/pages/AuthCallback"));
const Campaigns = lazyWithReload(() => import("@/pages/Campaigns"));
const GetInvolved = lazyWithReload(() => import("@/pages/GetInvolved"));
const Landing = lazyWithReload(() => import("@/pages/Landing"));
const PastEvents = lazyWithReload(() => import("@/pages/PastEvents"));
const Stories = lazyWithReload(() => import("@/pages/Stories"));
const UpcomingEvents = lazyWithReload(() => import("@/pages/UpcomingEvents"));
const Inboxes = lazyWithReload(() => import("@/pages/Inboxes"));
const MemoDetail = lazyWithReload(() => import("@/pages/MemoDetail"));
const NotFound = lazyWithReload(() => import("@/pages/NotFound"));
const PermissionDenied = lazyWithReload(() => import("@/pages/PermissionDenied"));
const Attachments = lazyWithReload(() => import("@/pages/Attachments"));
const Setting = lazyWithReload(() => import("@/pages/Setting"));
const Shortcuts = lazyWithReload(() => import("@/pages/Shortcuts"));
const SignIn = lazyWithReload(() => import("@/pages/SignIn"));
const SignUp = lazyWithReload(() => import("@/pages/SignUp"));
const UserProfile = lazyWithReload(() => import("@/pages/UserProfile"));

// Backward compatibility alias.
export const Routes = ROUTES;
export { ROUTES };

/**
 * Static route configuration. Exported so tests can assert on the tree shape
 * (e.g. that `/auth/callback` stays outside the guest-only guard subtree) and
 * so integration tests can drive a `createMemoryRouter` over the same tree.
 */
export const routeConfig: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    errorElement: <ChunkLoadErrorFallback />,
    children: [
      {
        path: Routes.AUTH,
        children: [
          // The OAuth callback must run regardless of the current session — an
          // authenticated tab elsewhere must not block it from consuming its
          // one-time OAuth state. Keep it outside the guest-only subtree.
          { path: "callback", element: <AuthCallback /> },
          {
            element: <AuthLayout />,
            children: [
              {
                element: <RequireGuestRoute />,
                children: [
                  { path: "", element: <SignIn /> },
                  { path: "admin", element: <AdminSignIn /> },
                  { path: "signup", element: <SignUp /> },
                ],
              },
            ],
          },
        ],
      },
      // Backward compatibility: the old `/home` URL now lives at `/`.
      { path: "home", element: <Navigate to={Routes.HOME} replace /> },
      {
        element: <CharityLayout />,
        children: [
          { index: true, element: <Landing /> },
          { path: Routes.ABOUT, element: <About /> },
          { path: Routes.STORIES, element: <Stories /> },
          { path: Routes.PAST_EVENTS, element: <PastEvents /> },
          { path: Routes.UPCOMING_EVENTS, element: <UpcomingEvents /> },
          { path: Routes.CAMPAIGNS, element: <Campaigns /> },
          { path: Routes.GET_INVOLVED, element: <GetInvolved /> },
          { path: Routes.EXPLORE, element: <Navigate to={Routes.STORIES} replace /> },
          { path: "memos/:uid", element: <MemoDetail /> },
          { path: "memos/shares/:token", element: <MemoDetail /> },
        ],
      },
      {
        element: <RootLayout />,
        children: [
          {
            element: <MainLayout />,
            children: [
              { path: "u/:username", element: <UserProfile /> },
              {
                element: <RequireAuthRoute />,
                children: [
                  { path: Routes.ARCHIVED, element: <Archived /> },
                  { path: Routes.SHORTCUTS, element: <Shortcuts /> },
                ],
              },
            ],
          },
          {
            element: <RequireAuthRoute />,
            children: [
              { path: Routes.ATTACHMENTS, element: <Attachments /> },
              { path: Routes.INBOX, element: <Inboxes /> },
              { path: Routes.SETTING, element: <Setting /> },
            ],
          },
          { path: "403", element: <PermissionDenied /> },
          { path: "404", element: <NotFound /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routeConfig);

export default router;

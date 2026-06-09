export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  STORIES: "/stories",
  PAST_EVENTS: "/events/past",
  UPCOMING_EVENTS: "/events/upcoming",
  CAMPAIGNS: "/campaigns",
  GET_INVOLVED: "/get-involved",
  ATTACHMENTS: "/attachments",
  INBOX: "/inbox",
  ARCHIVED: "/archived",
  SHORTCUTS: "/shortcuts",
  SETTING: "/setting",
  EXPLORE: "/explore",
  AUTH: "/auth",
  SHARED_MEMO: "/memos/shares",
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RoutePath = (typeof ROUTES)[RouteKey];

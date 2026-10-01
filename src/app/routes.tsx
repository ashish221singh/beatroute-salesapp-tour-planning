import { createHashRouter } from "react-router";
import { GoalTrackingIncentives } from "./components/GoalTrackingIncentives";
import { TimelinePage } from "./components/TimelinePage";
import { AddSchedulePage } from "./components/AddSchedulePage";
import { CreateSchedulePage } from "./components/CreateSchedulePage";
import { PendingItemsPage } from "./components/PendingItemsPage";
import { SchedulePage } from "./components/SchedulePage";
import { FeedPage } from "./components/FeedPage";
import { ReportsPage } from "./components/ReportsPage";

export const router = createHashRouter([
  {
    path: "/feed",
    Component: FeedPage,
  },
  {
    path: "/reports",
    Component: ReportsPage,
  },
  {
    path: "/schedule",
    Component: SchedulePage,
  },
  {
    path: "/create-schedule",
    Component: CreateSchedulePage,
  },
  {
    path: "/",
    Component: GoalTrackingIncentives,
  },
  {
    path: "/timeline",
    Component: TimelinePage,
  },
  {
    path: "/add-schedule",
    Component: AddSchedulePage,
  },
  {
    path: "/pending-items",
    Component: PendingItemsPage,
  },
]);

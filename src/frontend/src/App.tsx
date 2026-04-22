import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-load pages for performance
const SplashPage = lazy(() => import("./pages/SplashPage"));
const HomePage = lazy(() => import("./pages/HomePage"));
const DifficultyPage = lazy(() => import("./pages/DifficultyPage"));
const GamePage = lazy(() => import("./pages/GamePage"));
const VictoryPage = lazy(() => import("./pages/VictoryPage"));
const GameOverPage = lazy(() => import("./pages/GameOverPage"));
const DailyPage = lazy(() => import("./pages/DailyPage"));
const StatsPage = lazy(() => import("./pages/StatsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const HowToPlayPage = lazy(() => import("./pages/HowToPlayPage"));
const LevelSelectPage = lazy(() => import("./pages/LevelSelectPage"));

function RootLayout() {
  return (
    <div className="dark min-h-dvh bg-[#0A0A1A] text-foreground font-body">
      <Suspense fallback={<div className="min-h-dvh bg-[#0A0A1A]" />}>
        <Outlet />
      </Suspense>
      <Toaster theme="dark" position="top-center" />
    </div>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });

const splashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: SplashPage,
});
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/home",
  component: HomePage,
});
const difficultyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/difficulty",
  component: DifficultyPage,
});
const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/game",
  component: GamePage,
});
const victoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/victory",
  component: VictoryPage,
});
const gameOverRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/game-over",
  component: GameOverPage,
});
const dailyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/daily",
  component: DailyPage,
});
const statsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/stats",
  component: StatsPage,
});
const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: SettingsPage,
});
const howToPlayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/how-to-play",
  component: HowToPlayPage,
});
const levelSelectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/level-select",
  component: LevelSelectPage,
});

const routeTree = rootRoute.addChildren([
  splashRoute,
  homeRoute,
  difficultyRoute,
  gameRoute,
  victoryRoute,
  gameOverRoute,
  dailyRoute,
  statsRoute,
  settingsRoute,
  howToPlayRoute,
  levelSelectRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

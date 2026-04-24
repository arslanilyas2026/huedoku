import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  Suspense,
  lazy,
} from "react";

// ─── Error Boundary ────────────────────────────────────────────────────────────
interface EBState {
  hasError: boolean;
  message: string;
}
class ErrorBoundary extends Component<{ children: ReactNode }, EBState> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }
  static getDerivedStateFromError(error: Error): EBState {
    return { hasError: true, message: error?.message ?? "Unknown error" };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[HueDoku] Runtime error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-dvh flex flex-col items-center justify-center gap-5 px-6 text-center"
          style={{ background: "#0A0A1A" }}
        >
          <div className="text-4xl">⚠️</div>
          <h1
            className="text-xl font-bold font-display"
            style={{ color: "#FFD166" }}
          >
            Something went wrong
          </h1>
          <p
            className="text-sm max-w-xs"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, message: "" });
              window.location.href = "/";
            }}
            className="px-6 py-3 rounded-2xl font-semibold text-sm"
            style={{
              background: "linear-gradient(135deg, #4361EE, #7B2D8B)",
              color: "#fff",
            }}
          >
            Restart App
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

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
      <ErrorBoundary>
        <Suspense fallback={<div className="min-h-dvh bg-[#0A0A1A]" />}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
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

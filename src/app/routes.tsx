import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { LandingPage } from "./pages/LandingPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { DashboardPage } from "./pages/DashboardPage";
import { LearningPage } from "./pages/LearningPage";
import { LessonPage } from "./pages/LessonPage";
import { ChallengesPage } from "./pages/ChallengesPage";
import { ProgressPage } from "./pages/ProgressPage";
import { CommunityPage } from "./pages/CommunityPage";
import { ProfilePage } from "./pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/onboarding",
    element: <OnboardingPage />,
  },
  {
    path: "/app",
    element: <RootLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "learn", element: <LearningPage /> },
      { path: "learn/:subject/:lessonId", element: <LessonPage /> },
      { path: "challenges", element: <ChallengesPage /> },
      { path: "progress", element: <ProgressPage /> },
      { path: "community", element: <CommunityPage /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },
]);

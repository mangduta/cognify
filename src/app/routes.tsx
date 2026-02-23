import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { CourseView } from "./pages/CourseView";
import { Upload } from "./pages/Upload";
import { RecordingResult } from "./pages/RecordingResult";
import { Flashcards } from "./pages/Flashcards";
import { ExamMode } from "./pages/ExamMode";
import { KnowledgeHub } from "./pages/KnowledgeHub";
import { Settings } from "./pages/Settings";
import { AppLayout } from "./components/AppLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: Dashboard },
      { path: "course/:courseId", Component: CourseView },
      { path: "upload", Component: Upload },
      { path: "recording/:recordingId", Component: RecordingResult },
      { path: "flashcards", Component: Flashcards },
      { path: "exam", Component: ExamMode },
      { path: "knowledge-hub", Component: KnowledgeHub },
      { path: "settings", Component: Settings },
    ],
  },
]);
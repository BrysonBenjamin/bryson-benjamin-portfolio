import type { Location } from "react-router-dom";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnalyticsTracker } from "./analytics/AnalyticsTracker";
import TaskOverlay from "./components/TaskOverlay";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { privatePagesEnabled } from "./config/privatePages";
import { SaSaActor } from "./features/sa-sa/SaSaActor";
import { SaSaProvider } from "./features/sa-sa/SaSaProvider";
import { SaSaSceneProvider } from "./features/sa-sa/SaSaSceneProvider";
import HomePage from "./pages/HomePage";
import ResumePage from "./pages/ResumePage";
import SaSaPlaygroundPage from "./pages/SaSaPlaygroundPage";
import ResearchPage from "./pages/ResearchPage";
import TaskPage from "./pages/TaskPage";

function App() {
  const location = useLocation();
  const state = location.state as { background?: Location } | null;
  const background = state?.background;

  return (
    <SaSaProvider>
      <SaSaSceneProvider>
        <div className="portfolio-shell">
          <AnalyticsTracker />
          <SiteHeader />

          <main aria-label="Bryson Benjamin technical consulting">
            <Routes location={background ?? location}>
              <Route path="/" element={<HomePage />} />
              {privatePagesEnabled && (
                <>
                  <Route path="/research" element={<ResearchPage />} />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="/log/:id" element={<TaskPage />} />
                  <Route path="/sa-sa/playground" element={<SaSaPlaygroundPage />} />
                </>
              )}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {privatePagesEnabled && background && (
            <Routes>
              <Route path="/log/:id" element={<TaskOverlay />} />
            </Routes>
          )}

          <SiteFooter />
          {privatePagesEnabled && location.pathname === "/sa-sa/playground" && <SaSaActor hidden={Boolean(background)} />}
        </div>
      </SaSaSceneProvider>
    </SaSaProvider>
  );
}

export default App;

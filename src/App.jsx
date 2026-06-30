import { Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages/landingspage.jsx";
import { AboutPage } from "./pages/about.jsx";
import { CVPage } from "./pages/cv.jsx";
import { Layout } from "./components/layout.jsx";
import PersonalLeadershipJourney from "./pages/honours/PersonalLeadershipJourney.jsx";
import { HonoursOverview } from "./pages/honours/HonoursOverview.jsx";

export function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route exact path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/cv" element={<CVPage />} />
          <Route path="/honours" element={<HonoursOverview />} />
          <Route
            path="/honours/personal_leadership"
            element={<PersonalLeadershipJourney />}
          />
        </Routes>
      </Layout>
    </>
  );
}

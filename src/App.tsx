import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { BasketProvider } from "./lib/basket";
import { AppPage } from "./pages/AppPage";
import { BasketPage } from "./pages/Basket";
import { CaptainPage } from "./pages/Captain";
import { CaptainsPage } from "./pages/Captains";
import { ContactPage } from "./pages/Contact";
import { FaqPage } from "./pages/Faq";
import { FirstRunPage } from "./pages/FirstRun";
import { Home } from "./pages/Home";
import { ItemPage } from "./pages/Item";
import { JoinPage } from "./pages/Join";
import { LegalPage } from "./pages/Legal";
import { MembershipPage } from "./pages/Membership";
import { NotFound } from "./pages/NotFound";
import { PaceFinderPage } from "./pages/PaceFinder";
import { PaceGroupPage } from "./pages/PaceGroup";
import { PaceGroupsPage } from "./pages/PaceGroups";
import { RacePage } from "./pages/Race";
import { RacesPage } from "./pages/Races";
import { RunPage } from "./pages/Run";
import { RunsPage } from "./pages/Runs";
import { SafetyPage } from "./pages/Safety";
import { ShopPage } from "./pages/Shop";
import { StoriesPage } from "./pages/Stories";
import { StoryPage } from "./pages/Story";
import { TrainingPage } from "./pages/Training";
import { VolunteerPage } from "./pages/Volunteer";

export const App = () => (
  <BasketProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="runs" element={<RunsPage />} />
        <Route path="runs/:slug" element={<RunPage />} />
        <Route path="pace-groups" element={<PaceGroupsPage />} />
        <Route path="pace-groups/:slug" element={<PaceGroupPage />} />
        <Route path="pace-finder" element={<PaceFinderPage />} />
        <Route path="training" element={<TrainingPage />} />
        <Route path="membership" element={<MembershipPage />} />
        <Route path="join" element={<JoinPage />} />
        <Route path="captains" element={<CaptainsPage />} />
        <Route path="captains/:slug" element={<CaptainPage />} />
        <Route path="stories" element={<StoriesPage />} />
        <Route path="stories/:slug" element={<StoryPage />} />
        <Route path="races" element={<RacesPage />} />
        <Route path="races/:slug" element={<RacePage />} />
        <Route path="volunteer" element={<VolunteerPage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="shop/:slug" element={<ItemPage />} />
        <Route path="basket" element={<BasketPage />} />
        <Route path="app" element={<AppPage />} />
        <Route path="first-run" element={<FirstRunPage />} />
        <Route path="safety" element={<SafetyPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        {legalPages.map((p) => (
          <Route key={p.path} path={p.path} element={<LegalPage page={p} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BasketProvider>
);

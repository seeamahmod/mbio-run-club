import { AppSection } from "../sections/App";
import { Community } from "../sections/Community";
import { Cta } from "../sections/Cta";
import { Faq } from "../sections/Faq";
import { Hero } from "../sections/Hero";
import { Membership } from "../sections/Membership";
import { PaceGroups } from "../sections/PaceGroups";
import { Ticker } from "../sections/Ticker";
import { Training } from "../sections/Training";
import { WeeklyRuns } from "../sections/WeeklyRuns";

export const Home = () => (
  <>
    <Hero />
    <Ticker />
    <WeeklyRuns />
    <PaceGroups />
    <Training />
    <Community />
    <Membership />
    <AppSection />
    <Faq />
    <Cta />
  </>
);

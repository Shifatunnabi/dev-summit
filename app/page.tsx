import {
  AboutSection,
  CommunicationsSection,
  ComponentsSection,
  DeliverablesSection,
  FooterSection,
  HeroSection,
  NavigationSection,
  OutcomesSection,
  ParticipationSection,
  PillarsSection,
  ProgramSection,
  RegistrationCtaSection,
  SessionsSection,
  ThemesSection,
  VenueSection,
  WhoAttendsSection,
} from "./components/sections";

export default function DevelopmentSummitPage() {
  return (
    <main className="text-on-surface">
      <NavigationSection />
      <HeroSection />
      <AboutSection />
      <PillarsSection />
      <ProgramSection />
      <ComponentsSection />
      <ThemesSection />
      <WhoAttendsSection />
      <ParticipationSection />
      <VenueSection />
      <OutcomesSection />
      <SessionsSection />
      <RegistrationCtaSection />
      <CommunicationsSection />
      <DeliverablesSection />
      <FooterSection />
    </main>
  );
}

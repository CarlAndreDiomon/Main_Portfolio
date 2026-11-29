import { cookies } from "next/headers";
import Navbar from "./_components/Navbar";
import HeroSection from "./_components/HeroSection";
import ProjectsSection from "./_components/ProjectsSection";
import SkillsSection from "./_components/SkillsSection";
import ExperienceSection from "./_components/ExperienceSection";
import AchievementsSection from "./_components/AchievementsSection";
import ContactSection from "./_components/ContactSection";
import Footer from "./_components/Footer";
import PortfolioChatbot from "./_components/PortfolioChatbot";
import PortfolioTheme from "./_providers/PortfolioTheme";
import { ThemeProvider } from "./_providers/ThemeProvider";
import { THEME_COOKIE_NAME } from "./_providers/themeSettings";

export default async function Home() {
  const initialTheme =
    (await cookies()).get(THEME_COOKIE_NAME)?.value === "light"
      ? "light"
      : "dark";

  return (
    <ThemeProvider initialTheme={initialTheme}>
      <PortfolioTheme>
        <Navbar />
        <main>
          <HeroSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        <Footer />
        <PortfolioChatbot />
      </PortfolioTheme>
    </ThemeProvider>
  );
}

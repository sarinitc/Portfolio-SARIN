import { AboutSection } from "@/components/sections/AboutSection";
import { Certificates } from "@/components/sections/certificates";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";

export default function HomePage() {
  return (
    <div className="portfolio-home overflow-x-clip">
      <Hero />
      <AboutSection />
      <Services />
      <Skills />
      <Education />
      <Experience />
      <Certificates />
      <Contact />
    </div>
  );
}

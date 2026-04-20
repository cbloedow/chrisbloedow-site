import { GraduationCap, Award } from "lucide-react";
import profileImg from "@/assets/profile-light.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-display text-foreground mb-2">About Me</h2>
        <div className="w-16 h-1 bg-secondary mb-10 rounded-full" />
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="mb-8 flex justify-center md:justify-start">
              <div className="w-48 h-48 rounded-2xl overflow-hidden border-2 border-secondary/30 shadow-lg">
                <img
                  src={profileImg}
                  alt="Chris Bloedow"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm a data-driven problem solver pursuing a B.S. in Business Administration with a concentration in Analytics & AI at Biola University. 
              From political campaign analytics to interactive data visualizations, I bring a unique blend of technical skill and leadership experience.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mt-4">
              As an Eagle Scout, Resident Advisor, and Spikeball Club President, I thrive in roles where I can lead, serve, and make an impact.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-foreground text-lg">Biola University</h3>
                <p className="text-muted-foreground text-sm">B.S. Business Administration — Analytics & AI</p>
                <p className="text-secondary font-medium text-sm mt-1">GPA 3.8 · Expected Dec 2026</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-foreground text-lg">Eagle Scout</h3>
                <p className="text-muted-foreground text-sm">Troop 574 · Earned May 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

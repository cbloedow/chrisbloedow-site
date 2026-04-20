const technicalSkills = [
  "Excel", "Google Sheets", "SQL", "Python", "Tableau", "PowerBI",
  "Deepnote", "Google Colab", "Google Apps Script", "Vibe Coding",
];

const softSkills = [
  "Problem-solving", "Team Collaboration", "Leadership",
  "Verbal & Written Communication", "Data Analysis & Visualization",
  "Data-driven Decision Making", "Sales & Customer Service", "Detail-oriented",
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-muted/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-display text-foreground mb-2">Skills</h2>
        <div className="w-16 h-1 bg-secondary mb-12 rounded-full" />
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-sans font-semibold text-foreground text-lg mb-4">Technical</h3>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground font-medium hover:border-secondary/50 transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-sans font-semibold text-foreground text-lg mb-4">Interpersonal</h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full text-sm text-foreground font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

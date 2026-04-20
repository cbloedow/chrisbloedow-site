import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Campaign Outreach Analyst",
    company: "Hoffman for Snohomish",
    location: "Snohomish, WA",
    period: "Jun 2025 – Nov 2025",
    bullets: [
      "Built 10 precinct-level voter targeting visualizations in Excel, Tableau, and Google Earth",
      "Curated canvassing lists contributing to a 20% vote increase over the prior election",
      "Sent 1,500+ SMS messages to targeted groups of prospective voters",
    ],
  },
  {
    title: "Data Science Intern",
    company: "Jonathan Bloedow, Snohomish County PCO",
    location: "Remote",
    period: "Feb 2024 – May 2024",
    bullets: [
      "Wrote SQL/Python scripts for exploratory data analysis",
      "Created interactive Deepnote visualizations of precinct voting-pattern shifts (2020–2024)",
    ],
  },
  {
    title: "Resident Advisor",
    company: "Biola University",
    location: "La Mirada, CA",
    period: "Mar 2025 – Present",
    bullets: [
      "Collaborate with 17 RAs and one RD to serve 400+ residents",
      "Plan and execute community-building events for 40 male residents",
    ],
  },
  {
    title: "Sales Representative",
    company: "Zen's Tea House",
    location: "Whittier, CA",
    period: "Nov 2024 – Present",
    bullets: [
      "Managed solo vendor operations at La Mirada farmers market",
      "Conducted sales up to $500 per session, building repeat clientele",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6 bg-muted/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-display text-foreground mb-2">Experience</h2>
        <div className="w-16 h-1 bg-secondary mb-12 rounded-full" />
        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />
          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-12">
                <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-card border-2 border-secondary flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-secondary" />
                </div>
                <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="font-sans font-bold text-foreground text-lg">{exp.title}</h3>
                    <span className="text-secondary text-sm font-medium">{exp.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="text-muted-foreground text-sm flex gap-2">
                        <span className="text-secondary mt-1.5 shrink-0">•</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

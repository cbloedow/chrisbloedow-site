import { Star } from "lucide-react";
import spikeballImg from "@/assets/spikeball-club.jpg";
import raHonorImg from "@/assets/ra-honor.jpg";

const roles = [
  { 
    title: "Resident Advisor — \"Men of Honor\"", 
    org: "Biola University", 
    period: "Aug 2025 – Present",
    image: raHonorImg,
  },
  { 
    title: "Spikeball Club President", 
    org: "Biola University", 
    period: "Oct 2024 – Present",
    image: spikeballImg,
  },
  { title: "Leader/Director — Mock Rock", org: "Biola University", period: "Sep 2025 – Present" },
  { title: "Eagle Scout", org: "Troop 574", period: "Earned May 2023" },
];

const LeadershipSection = () => {
  return (
    <section id="leadership" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-display text-foreground mb-2">Leadership</h2>
        <div className="w-16 h-1 bg-secondary mb-12 rounded-full" />
        <div className="grid sm:grid-cols-2 gap-6">
          {roles.map((r, i) => (
            <div key={i} className="group bg-card border border-border rounded-xl overflow-hidden hover:border-secondary/50 transition-all duration-300">
              {r.image && (
                <div className="aspect-video overflow-hidden">
                  <img
                    src={r.image}
                    alt={r.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-5 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground">{r.title}</h3>
                  <p className="text-muted-foreground text-sm">{r.org}</p>
                  <p className="text-secondary text-xs font-medium mt-1">{r.period}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;

import heroBg from "@/assets/hero-bg.jpg";
import { Mail, MapPin, Phone } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay/80" />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-secondary font-medium tracking-[0.3em] uppercase text-sm mb-4 animate-fade-in">
          Analytics & AI
        </p>
        <h1 className="text-5xl md:text-7xl font-display text-primary-foreground mb-6">
          Chris Bloedow
        </h1>
        <p className="text-primary-foreground/70 text-lg md:text-xl mb-8 max-w-xl mx-auto leading-relaxed">
          Business Administration student specializing in Analytics & AI, turning data into decisions.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-primary-foreground/60 text-sm">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-secondary" />
            Lynnwood, WA
          </span>
          <span className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-secondary" />
            206-604-0902
          </span>
          <span className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-secondary" />
            c.bloedow@comcast.net
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

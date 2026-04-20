import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-display mb-4">Let's Connect</h2>
        <p className="text-primary-foreground/60 mb-8 max-w-md mx-auto">
          I'm always open to new opportunities in data analytics, AI, and business strategy.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 mb-10">
          <a href="mailto:c.bloedow@comcast.net" className="flex items-center gap-2 text-primary-foreground/80 hover:text-secondary transition-colors">
            <Mail className="w-4 h-4" />
            c.bloedow@comcast.net
          </a>
          <a href="tel:206-604-0902" className="flex items-center gap-2 text-primary-foreground/80 hover:text-secondary transition-colors">
            <Phone className="w-4 h-4" />
            206-604-0902
          </a>
          <span className="flex items-center gap-2 text-primary-foreground/80">
            <MapPin className="w-4 h-4" />
            Lynnwood, WA
          </span>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-primary-foreground/40 text-sm">
          © {new Date().getFullYear()} Chris Bloedow. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

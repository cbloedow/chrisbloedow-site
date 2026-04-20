import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, Project } from "@/lib/projects";

const ProjectCard = ({ project }: { project: Project }) => {
  const Icon = project.icon;
  const [selectedImg, setSelectedImg] = useState(0);
  const images = project.images || [];

  return (
    <div className="group bg-card border border-border rounded-xl overflow-hidden hover:border-secondary/50 transition-all duration-300 hover:shadow-md">
      {images && images.length > 0 && (
        <div className="relative">
          <div className="aspect-video overflow-hidden bg-muted">
            <img
              src={images[selectedImg]}
              alt={project.imageAlt || project.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          {images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === selectedImg ? "bg-secondary w-4" : "bg-primary-foreground/50"
                  }`}
                  aria-label={`View image ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
      <div className="p-6">
        <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
          <Icon className="w-5 h-5 text-secondary" />
        </div>
        <h3 className="font-sans font-bold text-foreground mb-1">{project.title}</h3>
        <p className="text-muted-foreground text-sm">{project.context}</p>
        {project.subtitle && <p className="text-muted-foreground text-xs mt-1">{project.subtitle}</p>}
        <span className="block text-secondary text-xs font-medium mt-3">{project.date}</span>

        <div className="mt-5 pt-4 border-t border-border/70">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex text-sm font-medium text-secondary hover:text-secondary/80 transition-colors"
          >
            View project
          </Link>
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-display text-foreground mb-2">Projects</h2>
        <div className="w-16 h-1 bg-secondary mb-12 rounded-full" />
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

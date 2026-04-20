import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import { projects } from "@/lib/projects";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = useMemo(() => projects.find((p) => p.slug === slug), [slug]);
  const [selectedImg, setSelectedImg] = useState(0);

  useEffect(() => {
    setSelectedImg(0);
  }, [slug]);

  if (!project) return <NotFound />;

  const hasCaseStudy =
    !!project.overview ||
    !!project.challenge?.length ||
    !!project.architectureSteps?.length ||
    !!project.skills?.length ||
    !!project.learnings ||
    !!project.outcomes?.length ||
    !!project.materials?.length ||
    !!project.reflection;
  const images = project.images || [];

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link
              to="/#projects"
              className="text-sm font-medium text-secondary hover:text-secondary/80 transition-colors"
            >
              ← Back to Projects
            </Link>
          </div>

          <h1 className="text-4xl font-display text-foreground">{project.title}</h1>
          <p className="text-muted-foreground mt-2">{project.context}</p>
          {project.subtitle && <p className="text-muted-foreground text-sm mt-2">{project.subtitle}</p>}
          <span className="block text-secondary text-xs font-medium mt-3">{project.date}</span>

          {images.length > 0 && (
            <div className="mt-10">
              <div className="aspect-video overflow-hidden bg-muted rounded-xl">
                <img
                  src={images[selectedImg]}
                  alt={project.imageAlt || project.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {images.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-2">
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

          {hasCaseStudy && (
            <div className="mt-12 space-y-8 text-sm text-muted-foreground">
              {project.overview && (
                <div>
                  <p className="text-foreground font-medium mb-2">Overview</p>
                  <p className="leading-relaxed">{project.overview}</p>
                </div>
              )}

              {project.challenge && project.challenge.length > 0 && (
                <div>
                  <p className="text-foreground font-medium mb-2">Challenge</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {project.challenge.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.architectureSteps && project.architectureSteps.length > 0 && (
                <div>
                  <p className="text-foreground font-medium mb-2">Solution architecture</p>
                  <ol className="list-decimal pl-5 space-y-1">
                    {project.architectureSteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              {project.skills && project.skills.length > 0 && (
                <div>
                  <p className="text-foreground font-medium mb-2">Skills demonstrated</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {project.skills.map((skill, i) => (
                      <li key={i}>{skill}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.learnings && (
                <div>
                  <p className="text-foreground font-medium mb-2">Key learnings</p>

                  <p className="text-foreground/90 font-medium mb-1">Where AI excels</p>
                  <ul className="list-disc pl-5 space-y-1 mb-3">
                    {project.learnings.aiExcels.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <p className="text-foreground/90 font-medium mb-1">Where AI falls short</p>
                  <ul className="list-disc pl-5 space-y-1 mb-3">
                    {project.learnings.aiFallsShort.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <p className="text-foreground/95">{project.learnings.takeaway}</p>
                </div>
              )}

              {project.outcomes && project.outcomes.length > 0 && (
                <div>
                  <p className="text-foreground font-medium mb-2">Outcomes</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {project.outcomes.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.materials && project.materials.length > 0 && (
                <div>
                  <p className="text-foreground font-medium mb-2">Files and materials</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {project.materials.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.reflection && (
                <div>
                  <p className="text-foreground font-medium mb-2">Reflection</p>
                  <p className="leading-relaxed">{project.reflection}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetail;


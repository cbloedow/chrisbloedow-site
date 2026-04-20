import { useState } from "react";
import portraitPurple from "@/assets/portrait-purple.jpg";
import purpleScene from "@/assets/purple-scene.jpg";
import profileLight from "@/assets/profile-light.jpg";
import spikeballClub from "@/assets/spikeball-club.jpg";
import raHonor from "@/assets/ra-honor.jpg";
import voterTargeting from "@/assets/voter-targeting.png";
import tableauSankey from "@/assets/tableau-sankey.png";
import precinctAnalysis from "@/assets/precinct-analysis.png";
import museumVisit from "@/assets/museum-visit.jpg";

const photos = [
  { src: profileLight, alt: "Chris at a light installation", span: "col-span-1 row-span-1" },
  { src: portraitPurple, alt: "Portrait in purple lighting", span: "col-span-1 row-span-2" },
  { src: spikeballClub, alt: "Running Spikeball Club at Biola", span: "col-span-1 row-span-1" },
  { src: museumVisit, alt: "Exploring the Dead Sea Scrolls exhibit", span: "col-span-1 row-span-1" },
  { src: purpleScene, alt: "At an immersive art experience", span: "col-span-1 row-span-1" },
  { src: raHonor, alt: "RA life in Men of Honor", span: "col-span-1 row-span-1" },
  { src: precinctAnalysis, alt: "Precinct-level voter targeting analysis — Snohomish 6", span: "col-span-2 row-span-1" },
  { src: voterTargeting, alt: "Voter segmentation pie chart", span: "col-span-1 row-span-1" },
  { src: tableauSankey, alt: "Tableau Sankey diagram — Father Closeness study", span: "col-span-2 row-span-1" },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="gallery" className="py-24 px-6 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-display text-foreground mb-2">Gallery</h2>
          <div className="w-16 h-1 bg-secondary mb-12 rounded-full" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
            {photos.map((photo, i) => (
              <button
                key={i}
                onClick={() => setLightbox(i)}
                className={`${photo.span} relative overflow-hidden rounded-xl group cursor-pointer border border-border hover:border-secondary/50 transition-all`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors flex items-end p-3">
                  <span className="text-primary-foreground text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    {photo.alt}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground text-2xl"
            aria-label="Close"
          >
            ✕
          </button>
          <img
            src={photos[lightbox].src}
            alt={photos[lightbox].alt}
            className="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default GallerySection;

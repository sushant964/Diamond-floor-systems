import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const photos = [
  { id: 1, category: "Garage Coatings", img: "https://i.ibb.co/mVV0QMxf/1781688721961.jpg" },
  { id: 2, category: "Metallic Floors", img: "https://i.ibb.co/cXtmmMFc/1781688735801.jpg" },
  { id: 3, category: "Epoxy Flooring", img: "https://i.ibb.co/qY9C0ppX/1781688727875.jpg" },
  { id: 4, category: "Commercial Projects", img: "https://i.ibb.co/W42f6VJg/1781688732426.jpg" },
  { id: 5, category: "Garage Coatings", img: "https://i.ibb.co/j9YSZzK8/1781688761705.jpg" },
  { id: 6, category: "Metallic Floors", img: "https://i.ibb.co/397C2Jkq/1781688764943.jpg" },
  { id: 7, category: "Epoxy Flooring", img: "https://i.ibb.co/NdKTcMZ2/1781688775877.jpg" },
];

export default function BestOfOurWork() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="flex flex-col bg-deep-charcoal border-b border-steel-gray min-h-screen">
      {/* Page Header */}
      <section className="relative pt-40 pb-24 bg-deep-charcoal text-center overflow-hidden border-b border-steel-gray">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1615809796727-2c93815c4d37?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Best Of Our Work"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#121212]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-diamond-silver mb-6">
            Best Of Our Work
          </h1>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-sm"></div>
          <p className="mt-6 text-[16px] text-diamond-silver">
            Take a look at some of our completed flooring transformations.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Masonry Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-steel-gray">
          <AnimatePresence>
            {photos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative h-80 overflow-hidden cursor-pointer bg-[#121212] block border-b border-steel-gray ${idx % 3 !== 2 ? 'lg:border-r' : ''} ${idx % 2 !== 1 ? 'md:border-r' : ''} md:border-b-steel-gray`}
                onClick={() => setSelectedImage(photo.img)}
              >
                <img 
                  src={photo.img} 
                  alt={photo.category} 
                  className="w-full h-full object-cover transition-transform duration-700 opacity-70 group-hover:opacity-100 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-deep-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 backdrop-blur-sm">
                  <ZoomIn className="w-8 h-8 text-white mb-3 transform scale-50 group-hover:scale-100 transition-transform duration-500" />
                  <span className="text-white font-bold tracking-[2px] uppercase text-[11px]">{photo.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#121212]/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-diamond-silver hover:text-white transition-colors outline-none z-50">
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              className="max-w-full max-h-[90vh] rounded-sm shadow-2xl border border-steel-gray"
              alt="Project fullscreen"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-24 bg-deep-charcoal text-center border-t border-steel-gray">
        <h2 className="text-3xl font-sans font-bold text-white mb-6">See A Finish You Like?</h2>
        <Link
          to="/contact"
          className="inline-block bg-electric-blue text-white px-8 py-4 rounded-sm font-bold uppercase tracking-[1px] text-[13px] transition-transform transform hover:-translate-y-1 shadow-[0_4px_15px_rgba(0,136,255,0.3)]"
        >
          Let's Discuss Your Project
        </Link>
      </section>
    </div>
  );
}

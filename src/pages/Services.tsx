import { Droplet, Layers, Box, Wrench, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: "epoxy",
    icon: Layers,
    title: "Epoxy Flooring",
    desc: "Durable, seamless flooring systems perfect for residential and commercial environments.",
    img: "https://i.ibb.co/HT2JMhS2/5310a22ac3e70a4b73dca24d03932647.jpg"
  },
  {
    id: "metallic",
    icon: Droplet,
    title: "Metallic Epoxy Floors",
    desc: "Luxury metallic finishes that create stunning, one-of-a-kind floor designs.",
    img: "https://i.ibb.co/DH0bJLyr/eb989ffb2e619470e4f1cabf6dac6eec.jpg"
  },
  {
    id: "garage",
    icon: Box,
    title: "Garage Floor Coatings",
    desc: "Transform ordinary garages into clean, professional-grade spaces.",
    img: "https://i.ibb.co/1YNxztXZ/19d340ad6e06b76a6a816ae3340d215f.jpg"
  }
];

export default function Services() {
  return (
    <div className="flex flex-col bg-deep-charcoal border-b border-steel-gray min-h-screen">
      {/* Page Header */}
      <section className="relative pt-40 pb-24 bg-deep-charcoal text-center overflow-hidden border-b border-steel-gray">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Services"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#121212]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-diamond-silver mb-6">
            Our Services
          </h1>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-sm"></div>
          <p className="mt-6 text-[16px] text-diamond-silver">
            Premium flooring solutions for every environment.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 border-b border-steel-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-steel-gray bg-[#121212]">
            {services.map((service, idx) => (
              <div key={service.id} className={`bg-transparent overflow-hidden hover:bg-glass transition-all duration-300 group flex flex-col border-b border-steel-gray ${idx % 3 !== 2 ? 'lg:border-r' : ''} ${idx % 2 !== 1 ? 'md:border-r' : ''} md:border-b-steel-gray`}>
                <div className="relative h-64 overflow-hidden border-b border-steel-gray">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover opacity-70 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute top-4 right-4 w-12 h-12 bg-[#121212] border border-steel-gray flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-electric-blue" />
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h2 className="text-[18px] font-semibold text-white mb-4 group-hover:text-electric-blue transition-colors">{service.title}</h2>
                  <p className="text-[13px] text-diamond-silver mb-8 flex-grow leading-[1.6]">{service.desc}</p>
                  
                  <Link to="/contact" className="inline-flex items-center gap-2 font-bold text-electric-blue hover:text-white transition-colors mt-auto uppercase tracking-[1px] text-[11px]">
                    Request Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-electric-blue text-center text-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-sans font-bold mb-6">Not sure what you need?</h2>
          <p className="text-[15px] text-white/90 mb-8 max-w-lg mx-auto">We offer free site consultations to help identify the perfect flooring system for your space.</p>
          <Link
            to="/contact"
            className="inline-block bg-[#121212] text-white px-8 py-4 rounded-sm font-bold uppercase tracking-[1px] text-[13px] transition-transform transform shadow-[0_4px_15px_rgba(18,18,18,0.5)] border border-steel-gray"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}

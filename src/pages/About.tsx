import { Shield, Target, Star, Award, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="flex flex-col bg-deep-charcoal border-b border-steel-gray">
      {/* Page Header */}
      <section className="relative pt-40 pb-24 bg-deep-charcoal text-center overflow-hidden border-b border-steel-gray">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541888086055-e877eeb0c9ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="About Diamond Floor Systems"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#121212]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-diamond-silver mb-6">
            Built On Quality,
            <br />
            Precision & Craftsmanship
          </h1>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-sm"></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 border-b border-steel-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-sans font-bold text-white mb-6">
                Exceptional Attention to Detail.
              </h2>
              <div className="space-y-6 text-[15px] text-diamond-silver leading-[1.6]">
                <p>
                  At Diamond Floor Systems, we believe every floor deserves
                  exceptional attention to detail.
                </p>
                <p>
                  Our mission is to provide premium epoxy flooring and concrete
                  coating solutions that combine beauty, durability, and
                  long-term performance.
                </p>
                <p>
                  From garages and basements to commercial and industrial
                  facilities, we deliver high-quality flooring systems tailored
                  to each client's specific aesthetic and functional needs.
                </p>
                <p>
                  We take pride in creating floors that not only look incredible
                  on day one but continue to perform and shine for years to
                  come. That is why we use only commercial-grade materials and
                  exhaustive preparation processes.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-electric-blue/5 border border-steel-gray transform rotate-3"></div>
              <img
                src="https://i.ibb.co/JFmv4fXH/1781690666387.jpg"
                alt="Contractor working"
                className="relative border border-steel-gray shadow-2xl object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-deep-charcoal text-center text-white">
        <div className="max-w-3xl mx-auto px-4 border border-steel-gray p-16 bg-[#1a1a1a]">
          <h2 className="text-3xl font-sans font-bold mb-6">
            Work With The Experts Today
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-electric-blue text-white px-8 py-4 rounded-sm font-bold text-[13px] uppercase tracking-[1px] transition-transform transform hover:-translate-y-1 shadow-[0_4px_15px_rgba(0,136,255,0.3)]"
          >
            Contact us for a quote
          </Link>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Shield,
  Wrench,
  Droplet,
  Layers,
  ThumbsUp,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-deep-charcoal border-b border-steel-gray">
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.ibb.co/JFmv4fXH/1781690666387.jpg"
            alt="Premium Epoxy Floor"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 text-electric-blue text-[11px] font-semibold tracking-[4px] uppercase mb-6">
              Premium Epoxy Solutions
            </span>
            <h1 className="text-5xl md:text-7xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-diamond-silver mb-6 tracking-tight leading-[1.1]">
              Making One Floor <br className="hidden md:block" />
              Beautiful At A Time.
            </h1>
            <p className="mt-4 text-[16px] text-diamond-silver max-w-lg mx-auto font-normal leading-[1.6] mb-10">
              Transforming residential and industrial spaces into durable,
              architectural statements with NJ's most trusted concrete coating
              experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-electric-blue text-white px-7 py-[14px] rounded-sm font-bold text-[13px] uppercase tracking-[1px] transition-transform shadow-[0_4px_15px_rgba(0,136,255,0.3)]"
              >
                Get A Free Quote
              </Link>
              <Link
                to="/work"
                className="w-full sm:w-auto bg-transparent border border-steel-gray hover:bg-glass text-white px-7 py-[14px] rounded-sm font-bold text-[13px] uppercase tracking-[1px] transition-all"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-16 flex flex-wrap justify-center gap-6 sm:gap-12 text-sm md:text-base font-medium text-gray-300"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-electric-blue" />{" "}
              Residential & Commercial
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-electric-blue" /> Premium
              Coating Systems
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-electric-blue" /> Durable
              Finishes
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-deep-charcoal border-b border-steel-gray relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-white mb-4">
              Why Choose Diamond Floor Systems?
            </h2>
            <div className="w-24 h-1 bg-electric-blue mx-auto rounded-sm"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Wrench,
                title: "Expert Craftsmanship",
                desc: "Years of specialized experience in high-end floor coatings.",
                num: "01",
              },
              {
                icon: Shield,
                title: "Premium Materials",
                desc: "We use only the highest grade industrial epoxies and polyaspartics.",
                num: "02",
              },
              {
                icon: Layers,
                title: "Long-Lasting Durability",
                desc: "Engineered to withstand heavy traffic, impact, and spills.",
                num: "03",
              },
              {
                icon: Droplet,
                title: "Modern Floor Designs",
                desc: "From solid colors to stunning custom metallic illusions.",
                num: "04",
              },
              {
                icon: CheckCircle2,
                title: "Professional Service",
                desc: "Prompt, clean, and respectful of your property and time.",
                num: "05",
              },
              {
                icon: ThumbsUp,
                title: "Customer Satisfaction",
                desc: "Our reputation is built on exceeding client expectations.",
                num: "06",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="border-b border-r border-steel-gray p-10 hover:bg-glass transition-colors group cursor-default"
              >
                <span className="text-[10px] font-mono text-electric-blue opacity-60 mb-2 block">
                  {feature.num} /
                </span>
                <h3 className="text-[18px] font-semibold text-white my-3">
                  {feature.title}
                </h3>
                <p className="text-[13px] text-diamond-silver leading-[1.5]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-deep-charcoal border-b border-steel-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-white mb-4">
              Our Professional Process
            </h2>
            <div className="w-24 h-1 bg-electric-blue mx-auto rounded-sm"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-steel-gray">
            {[
              {
                num: "01",
                title: "Consultation",
                desc: "We assess your floor and discuss your vision and options.",
              },
              {
                num: "02",
                title: "Preparation",
                desc: "Diamond grinding to ensure a perfect mechanical bond.",
              },
              {
                num: "03",
                title: "Installation",
                desc: "Expert application of premium base coats and flakes/metallics.",
              },
              {
                num: "04",
                title: "Flawless Finish",
                desc: "High-build clear topcoat for ultimate protection and shine.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="relative p-10 text-center border-r border-steel-gray last:border-r-0 hover:bg-glass transition-colors"
              >
                <span className="text-[10px] font-mono text-electric-blue opacity-60 mb-4 block">
                  STEP {step.num} /
                </span>
                <h3 className="text-[18px] font-semibold text-white my-3">
                  {step.title}
                </h3>
                <p className="text-[13px] text-diamond-silver leading-[1.5]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-deep-charcoal relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-deep-charcoal"></div>
        <div className="absolute inset-0 bg-[url('https://i.ibb.co/JFmv4fXH/1781690666387.jpg')] opacity-5 bg-cover bg-center"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center border border-steel-gray p-16 bg-[#121212]/80 backdrop-blur-sm">
          <h2 className="text-4xl md:text-6xl font-sans font-bold text-white mb-8">
            Ready To Transform Your Floors?
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-electric-blue hover:bg-electric-blue-hover text-white px-10 py-4 rounded-sm font-bold text-[13px] uppercase tracking-[1px] transition-transform shadow-[0_4px_15px_rgba(0,136,255,0.3)]"
          >
            Request A Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}

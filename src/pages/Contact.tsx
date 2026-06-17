import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Epoxy Flooring",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setIsSubmitted(true), 500);
  };

  return (
    <div className="flex flex-col bg-deep-charcoal border-b border-steel-gray min-h-screen">
      {/* Page Header */}
      <section className="relative pt-40 pb-24 bg-deep-charcoal text-center overflow-hidden border-b border-steel-gray">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541888086055-e877eeb0c9ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Contact Us"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#121212]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-diamond-silver mb-6">
            Let's Create A Floor <br className="hidden md:block"/>You'll Love
          </h1>
          <div className="w-24 h-1 bg-electric-blue mx-auto rounded-sm"></div>
          <p className="mt-6 text-[16px] text-diamond-silver">
            Contact Diamond Floor Systems today for a free consultation and quote.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 border-b border-steel-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-sans font-bold text-white mb-8">Get In Touch</h2>
              <p className="text-diamond-silver mb-10 text-[15px] leading-[1.6]">
                Whether you have a question about our services or are ready to schedule a free estimate, we're here to help. Reach out to us using the details below or fill out the form.
              </p>
              
              <div className="space-y-8">
                <a href="tel:+19084054939" className="flex items-start gap-5 group">
                  <div className="w-14 h-14 bg-[#121212] border border-steel-gray flex items-center justify-center group-hover:bg-glass transition-colors">
                    <Phone className="w-6 h-6 text-electric-blue group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[15px] text-white mb-1 uppercase tracking-[1px]">Phone Number</h3>
                    <p className="text-diamond-silver group-hover:text-electric-blue transition-colors text-[14px]">+1 908-405-4939</p>
                  </div>
                </a>

                <a href="mailto:DiamondFloorSystems@gmail.com" className="flex items-start gap-5 group">
                  <div className="w-14 h-14 bg-[#121212] border border-steel-gray flex items-center justify-center group-hover:bg-glass transition-colors">
                    <Mail className="w-6 h-6 text-electric-blue group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[15px] text-white mb-1 uppercase tracking-[1px]">Email Address</h3>
                    <p className="text-diamond-silver group-hover:text-electric-blue transition-colors break-all text-[14px]">DiamondFloorSystems@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-[#121212] border border-steel-gray flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-electric-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[15px] text-white mb-1 uppercase tracking-[1px]">Service Area</h3>
                    <p className="text-diamond-silver text-[14px]">Great Meadows, New Jersey<br/>& Surrounding Areas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#1a1a1a] p-8 md:p-10 border border-steel-gray">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-20 h-20 bg-[#121212] border border-steel-gray flex items-center justify-center mb-6">
                    <Send className="w-10 h-10 text-electric-blue" />
                  </div>
                  <h3 className="text-3xl font-bold font-sans text-white mb-4">Request Sent!</h3>
                  <p className="text-diamond-silver font-medium">Thank you for reaching out. We will get back to you shortly with your free quote.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold font-sans text-white mb-6">Request A Free Quote</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[11px] font-bold text-diamond-silver uppercase tracking-[1px]">Full Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-sm bg-[#121212] border border-steel-gray text-white focus:border-electric-blue outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-[11px] font-bold text-diamond-silver uppercase tracking-[1px]">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-sm bg-[#121212] border border-steel-gray text-white focus:border-electric-blue outline-none transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-[11px] font-bold text-diamond-silver uppercase tracking-[1px]">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-sm bg-[#121212] border border-steel-gray text-white focus:border-electric-blue outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="text-[11px] font-bold text-diamond-silver uppercase tracking-[1px]">Service Needed</label>
                    <select 
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full px-4 py-3 rounded-sm bg-[#121212] border border-steel-gray text-white focus:border-electric-blue outline-none transition-colors appearance-none"
                    >
                      <option>Epoxy Flooring</option>
                      <option>Metallic Epoxy Floors</option>
                      <option>Garage Floor Coatings</option>
                      <option>Concrete Coatings</option>
                      <option>Concrete Polishing</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[11px] font-bold text-diamond-silver uppercase tracking-[1px]">Project Details</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-sm bg-[#121212] border border-steel-gray text-white focus:border-electric-blue outline-none transition-colors resize-none"
                      placeholder="Tell us about your floor dimension, condition, and timelines..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-electric-blue hover:opacity-90 text-white py-4 rounded-sm font-bold text-[13px] uppercase tracking-[1px] transition-colors flex justify-center items-center gap-2 shadow-[0_4px_15px_rgba(0,136,255,0.3)]"
                  >
                    Send Request <Send className="w-5 h-5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Floating Call Button (Mobile) */}
      <a href="tel:+19084054939" className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-electric-blue text-white rounded-sm border border-steel-gray flex items-center justify-center shadow-[0_4px_15px_rgba(0,136,255,0.3)] z-50 hover:-translate-y-1 transition-transform">
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}

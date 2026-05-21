import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 mix-blend-luminosity"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop")',
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/80 to-[#080808]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-[1.1] drop-shadow-lg">
            The Art of <br className="hidden md:block" />
            <span className="italic font-light">Refinement.</span>
          </h1>
          <p className="max-w-md mx-auto text-white/40 text-sm font-light mb-12 leading-relaxed drop-shadow">
            Experience the pinnacle of professional hair styling and holistic spa treatments. Elevate your aesthetic with our master stylists in an environment designed for absolute serenity.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#book"
              className="px-8 py-4 bg-gold-500 hover:bg-[#b8962d] text-black font-bold tracking-widest uppercase text-xs rounded-lg transition-all flex items-center justify-center w-full sm:w-auto"
            >
              Book Appointment
            </a>
            <a 
              href="#services"
              className="px-8 py-4 bg-transparent border border-white/20 hover:border-gold-500 text-white font-bold tracking-widest uppercase text-xs rounded-lg transition-all flex items-center justify-center w-full sm:w-auto"
            >
              Our Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

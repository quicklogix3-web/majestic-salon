import { MapPin, Clock, Phone, Wifi, CreditCard, Users, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 bg-transparent border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Information Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold-500 uppercase tracking-[0.4em] text-[10px] font-semibold mb-4">About Us</p>
            <h2 className="text-4xl font-serif text-white mb-8">Elevating Beauty Since Inception</h2>
            <p className="text-white/40 font-light leading-relaxed mb-12">
              Located in the heart of Kharghar, Majestic Salon, Spa & Academy - Branch No - 5, is synonymous with luxury and expertise. Our expert stylists and therapists are dedicated to providing a transformative experience tailored precisely to your needs.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-medium mb-1">Location</h4>
                  <a href="https://maps.google.com/?q=Shop+11,+Mahaavir+Heritage,+Sector+35I,+Kharghar,+Panvel,+Maharashtra+410210" target="_blank" rel="noopener noreferrer" className="block text-white/40 text-sm leading-relaxed hover:text-gold-500 transition-colors">
                    Shop No - 11, Mahaavir Heritage,<br />
                    Sector 35I, Kharghar, Panvel,<br />
                    Maharashtra 410210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-medium mb-1">Hours</h4>
                  <p className="text-white/40 text-sm">Wednesday - Monday: 10:00 AM – 8:00 PM</p>
                  <p className="text-white/20 italic text-xs mt-1">Closed on Tuesdays</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-medium mb-1">Contact</h4>
                  <a href="tel:9137123896" className="block text-white/40 text-sm hover:text-gold-500 transition-colors">9137123896</a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Amenities & Specs Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-gold-500/10 blur-[100px] rounded-full" />
            <h3 className="text-2xl font-serif text-white mb-8">Salon Experience</h3>
            
            <div className="space-y-8 relative z-10">
              <div>
                <h4 className="text-gold-500 text-[10px] font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Amenities
                </h4>
                <ul className="text-white/50 font-light text-sm space-y-2">
                  <li className="flex items-center gap-3"><Wifi className="w-4 h-4 text-white/30" /> Free Wi-Fi</li>
                  <li className="flex items-center gap-3"><Users className="w-4 h-4 text-white/30" /> Restroom Access</li>
                </ul>
              </div>

              <div>
                <h4 className="text-gold-500 text-[10px] font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Atmosphere
                </h4>
                <ul className="text-white/50 font-light text-sm space-y-2">
                  <li>LGBTQ+ friendly</li>
                  <li>Good for kids</li>
                  <li>Appointments recommended</li>
                  <li>On-site services</li>
                </ul>
              </div>

              <div>
                <h4 className="text-gold-500 text-[10px] font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Payments
                </h4>
                <ul className="text-white/50 font-light text-sm space-y-2">
                  <li className="flex items-center gap-3"><CreditCard className="w-4 h-4 text-white/30" /> Credit cards</li>
                  <li className="flex items-center gap-3"><CreditCard className="w-4 h-4 text-white/30" /> Debit cards</li>
                  <li className="flex items-center gap-3"><CreditCard className="w-4 h-4 text-white/30" /> NFC mobile payments</li>
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

import { MapPin, Phone, Scissors } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-transparent pt-20 pb-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-gold-500/40 bg-[#080808]">
                <span className="font-serif text-gold-500 font-bold text-xl">M</span>
                <Scissors className="w-3.5 h-3.5 text-gold-500 absolute -bottom-1 -right-1 -rotate-45 drop-shadow-md bg-[#080808] rounded-full" />
              </div>
              <span className="text-xl font-serif tracking-[0.2em] uppercase font-light text-white">Majestic</span>
            </a>
            <p className="text-white/40 font-light text-sm max-w-sm leading-relaxed mb-6">
              Elevating personal style and wellness in a luxurious, inclusive environment. Experience Kharghar's premier salon and spa destination.
            </p>
            <div className="mt-6 rounded-lg overflow-hidden border border-white/10 relative h-48 w-full max-w-sm">
              <iframe
                title="Majestic Salon Location"
                src="https://maps.google.com/maps?q=Majestic+Salon,+Mahaavir+Heritage,+Sector+35I,+Kharghar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div>
            <h4 className="text-gold-500 font-bold tracking-widest text-[10px] uppercase mb-6">Links</h4>
            <ul className="space-y-4 text-sm font-light text-white/40">
              <li><a href="#home" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold-500 transition-colors">Gallery</a></li>
              <li><a href="#about" className="hover:text-gold-500 transition-colors">About Us</a></li>
              <li><a href="#book" className="hover:text-gold-500 transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold-500 font-bold tracking-widest text-[10px] uppercase mb-6">Contact</h4>
            <ul className="space-y-4 text-sm font-light text-white/40">
              <li>
                <a href="tel:9137123896" className="flex items-start gap-3 hover:text-gold-500 transition-colors">
                  <Phone className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  9137123896
                </a>
              </li>
              <li>
                <a href="https://maps.google.com/?q=Shop+11,+Mahaavir+Heritage,+Sector+35I,+Kharghar,+Panvel,+Maharashtra+410210" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-gold-500 transition-colors">
                  <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  Shop 11, Mahaavir Heritage, Sector 35I, Kharghar
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/30 uppercase tracking-widest font-light">
          <p>&copy; {new Date().getFullYear()} Majestic Salon, Spa & Academy. Branch No - 5.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

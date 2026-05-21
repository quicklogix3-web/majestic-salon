import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { appendBooking } from '../lib/sheets';

export function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) return alert('Full name is required');
    if (!/^\d{10}$/.test(formData.phone.trim())) return alert('Mobile number must be exactly 10 digits');
    if (!formData.service) return alert('Service selection is required');
    if (!formData.date) return alert('Preferred date is required');
    if (!formData.time) return alert('Preferred time is required');

    setIsSubmitting(true);
    try {
      const now = new Date();
      const formattedTimestamp = `${now.toLocaleDateString('en-US', { weekday: 'short' })} ${now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
      
      await appendBooking({
        timestamp: formattedTimestamp,
        ...formData
      });

      alert(`Appointment request sent! Our team will confirm shortly.`);
      setFormData({ name: '', phone: '', service: '', date: '', time: '' });
    } catch (err: any) {
      console.error(err);
      alert('Failed to submit booking. Check configuration. ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const WHATSAPP_NUMBER = '9137123896';
  const whatsappMessage = `Hello Majestic Salon Kharghar,\n\nI would like to book an appointment.\n\nName: \nService required: \nPreferred Date: \nPreferred Time: \n\nPlease let me know your availability. Thank you!`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="book" className="py-24 bg-transparent relative z-10">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold-500 uppercase tracking-[0.4em] text-[10px] font-semibold mb-4">Reservations</p>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Book Your Experience</h2>
          <p className="text-white/40 font-light max-w-2xl mx-auto">
            Choose your preferred method of booking. Request an appointment through our online form or connect with us directly instantly via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-start">
          
          {/* Booking Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 md:p-10"
          >
            <h3 className="text-xl font-serif text-white mb-8 text-center md:text-left">Reserve Your Experience</h3>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-white/40">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-white/40">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    pattern="\d{10}"
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider text-white/40">Service Selection</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500/50 appearance-none transition-colors"
                >
                  <option value="">Select a service...</option>
                  <option value="Haircut & Styling">Haircut & Styling</option>
                  <option value="Coloring & Highlights">Coloring & Highlights</option>
                  <option value="Spa Treatments">Spa Treatments</option>
                  <option value="Facials">Facials</option>
                  <option value="Bridal/Event Makeup">Bridal/Event Makeup</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-white/40">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500/50 transition-colors [color-scheme:dark]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-white/40">Preferred Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500/50 transition-colors [color-scheme:dark]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 bg-gold-500 text-black font-bold uppercase tracking-widest text-xs py-4 rounded-lg hover:bg-[#b8962d] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Processing...' : 'BOOK AN APPOINTMENT'}
              </button>
            </form>
          </motion.div>

          {/* Quick Connect */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col justify-center items-center h-full gap-4 p-8 border border-[#25D366]/20 bg-[#25D366]/5 rounded-2xl"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full border border-[#25D366]/40 text-[#25D366] font-bold uppercase tracking-widest text-xs py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#25D366]/5 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              Chat on WhatsApp
            </a>
            <div className="relative py-2 w-full">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#25D366]/10"></div></div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest"><span className="bg-[#121413] px-2 text-[#25D366]/40">or call us</span></div>
            </div>
            <p className="text-white/80 font-serif text-xl tracking-widest">
              +91 91371 23896
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

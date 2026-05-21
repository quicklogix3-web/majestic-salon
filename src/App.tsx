import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#080808] text-[#e0e0e0] min-h-screen selection:bg-gold-500 selection:text-black font-sans relative">
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gold-500 opacity-5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-gold-500 opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

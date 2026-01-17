
import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Instagram, 
  Facebook, 
  Twitter, 
  MapPin, 
  Phone, 
  Download,
  Star,
  Truck,
  ShoppingBag,
  Utensils,
  ChevronRight
} from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Corrected: Renamed internal scrollTo to handleScrollTo to avoid confusion with window.scrollTo
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'py-4 glass-nav shadow-2xl' : 'py-8 bg-transparent'}`}>
      <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleScrollTo('home')}>
          <Flame className="text-accent group-hover:scale-110 transition-transform" size={28} />
          <span className="font-heading text-2xl font-bold text-ivory tracking-tighter uppercase">CHILLI CHOPPER</span>
        </div>
        
        <ul className="hidden lg:flex items-center gap-12 font-body text-[13px] tracking-[0.2em] uppercase font-bold text-ivory/70">
          <li><button onClick={() => handleScrollTo('home')} className="hover:text-accent transition-colors">Home</button></li>
          <li><button onClick={() => handleScrollTo('menu')} className="hover:text-accent transition-colors">Menu</button></li>
          <li><button onClick={() => handleScrollTo('about')} className="hover:text-accent transition-colors">About Us</button></li>
          <li><button onClick={() => handleScrollTo('contact')} className="hover:text-accent transition-colors">Contact Us</button></li>
        </ul>

        <button className="btn-1 bg-accent text-ivory px-8 py-3 text-[12px] font-bold tracking-[0.2em] uppercase pill-button aura-glow">
          Book A Table
        </button>
      </div>
    </nav>
  );
};

const TestimonialSlider = () => {
  const reviews = [
    { name: "Haris Sheikh", text: "The mutton handi is a masterclass in fire. Gujranwala's best." },
    { name: "Zainab Malik", text: "Elite vibes and authentic smoke. The legacy is real." },
    { name: "Ahmed Raza", text: "Consistently brilliant flavor. A true Liberty Market gem." }
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIdx((p) => (p + 1) % reviews.length), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center py-12">
      <div className="flex justify-center gap-1 mb-6">
        {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-accent text-accent" />)}
      </div>
      <p className="text-2xl md:text-3xl font-heading text-ivory italic mb-8 max-w-2xl mx-auto leading-relaxed">
        "{reviews[idx].text}"
      </p>
      <h5 className="text-accent font-bold tracking-widest uppercase text-xs">{reviews[idx].name}</h5>
    </div>
  );
};

export default function App() {
  const menu = [
    { n: "Mutton Chappal Kabab", p: "1,995", d: "Signature heritage recipe since 1995" },
    { n: "Premium Lamb Chops", p: "2,450", d: "Seared over natural pit charcoal" },
    { n: "Special Mutton Handi", p: "2,200", d: "Slow cooked in traditional clay" },
    { n: "Desi Ghee Chicken Karahi", p: "1,950", d: "Organic richness in every bite" },
    { n: "Liberty Mixed Platter", p: "3,200", d: "The best of our grill selection" },
    { n: "Beef Steak au Poivre", p: "1,850", d: "Classic peppercorn elite cut" },
    { n: "Royal Kabuli Pulao", p: "1,350", d: "Fragrant saffron & tender meat" },
    { n: "Chilli Grilled Fish", p: "2,100", d: "Seasonal catch with spice rub" },
    { n: "Mutton Rosh Fiery", p: "1,450", d: "Authentic Quetta inspired heat" },
    { n: "Dark Chocolate Lava", p: "750", d: "Warm molten heart dessert" }
  ];

  // Global scroll function for sections outside Navbar
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-base min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="min-h-screen flex items-center pt-24 px-6 md:px-12">
        <div className="max-w-[1300px] mx-auto hero-grid w-full">
          <div>
            <p className="text-accent font-bold tracking-[0.5em] mb-6 uppercase text-sm">Est. 1995</p>
            <h1 className="text-5xl md:text-[56px] font-heading text-ivory leading-[1.1] mb-10">
              Crafting Gujranwala's <br/><span className="italic text-accent">Finest Culinary Art</span>
            </h1>
            <p className="text-rose text-lg mb-12 text-center mx-auto max-w-md font-light leading-relaxed">
              Experience the masterclass of fire and heritage. Thirty years of smoke-infused perfection in the heart of the city.
            </p>
            <div className="flex gap-6">
              {/* Corrected: Use scrollToSection instead of window.scrollTo */}
              <button onClick={() => scrollToSection('menu')} className="bg-accent text-ivory text-center mx-auto max-w-md px-10 py-4 text-[12px] font-bold tracking-[0.3em] uppercase pill-button aura-glow">
                View Menu
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-accent/10 blur-[120px] rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-auto rounded-3xl shadow-2xl relative z-10 border border-white/5"
              alt="Elite Steak"
            />
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 px-6 md:px-12 bg-surface/50">
        <div className="max-w-[900px] mx-auto text-center">
          <span className="text-accent font-bold tracking-[0.4em] uppercase text-[11px] mb-6 block">Our Legacy</span>
          <h2 className="text-4xl md:text-6xl font-heading text-ivory mb-12 italic">The Architects of the Primal Flame.</h2>
          <p className="text-xl text-rose font-light leading-relaxed">
            Since 1995, Chilli Chopper has been more than a restaurant—it's a landmark. We've spent three decades perfecting the art of the flame, ensuring every dish tells a story of tradition, quality, and soul.
          </p>
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="py-32 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-heading text-ivory mb-4">Elite Selection</h2>
            <div className="h-1 w-24 bg-accent mx-auto"></div>
          </div>
          <div className="space-y-2 mb-16">
            {menu.map((item, i) => (
              <div key={i} className="menu-row flex items-center justify-between py-6 px-4 group hover:bg-white/5 transition-all rounded-xl">
                <div className="flex-1">
                  <h4 className="text-xl font-heading text-ivory mb-1 group-hover:translate-x-2 transition-transform">{item.n}</h4>
                  <p className="text-xs text-rose/60 uppercase tracking-widest">{item.d}</p>
                </div>
                <div className="price text-xl font-heading text-accent transition-all">PKR {item.p}</div>
              </div>
            ))}
          </div>
          <button className="m-btn w-full bg-accent/10 border border-accent text-accent py-6 text-[12px] font-bold tracking-[0.4em] uppercase pill-button hover:bg-accent hover:text-ivory transition-all flex items-center justify-center gap-3">
            <Download size={18} /> Download Full Menu (PDF)
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-6">
          <TestimonialSlider />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="h-[550px] relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3378.1182276906!2d74.1956108!3d32.1873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f290000000001%3A0x0!2zMzLCsDExJzE0LjMiTiA3NMKwMTEnNDQuMiJF!5e0!3m2!1sen!2spk!4v1620000000000" 
          width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(90%)' }} allowFullScreen loading="lazy"
        />
        <div className="absolute top-1/2 left-6 md:left-24 -translate-y-1/2 bg-surface p-10 md:p-14 shadow-2xl max-w-sm rounded-3xl border border-accent/20">
          <h4 className="text-3xl font-heading text-ivory mb-8 italic">Visit the Hearth</h4>
          <div className="space-y-8">
            <div className="flex gap-4">
              <MapPin size={22} className="text-accent flex-shrink-0" />
              <p className="text-sm text-ivory font-bold italic">Liberty Market, Sialkot Road, Gujranwala</p>
            </div>
            <div className="flex gap-4">
              <Phone size={22} className="text-accent flex-shrink-0" />
              <div className="space-y-2">
                <p className="text-xl font-heading font-bold text-ivory">0320 7186800</p>
                <p className="text-xl font-heading font-bold text-ivory">+92 316 1100011</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL FOOTER */}
      <footer className="py-24 bg-[#050505] border-t border-white/5 px-6 md:px-12">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Flame className="text-accent" size={28} />
              <span className="font-heading text-2xl font-bold uppercase text-ivory">CHILLI CHOPPER</span>
            </div>
            <p className="text-rose text-sm italic leading-relaxed font-light">
              Thirty years of smoke, thirty years of heritage. Redefining the elite culinary map of Gujranwala since 1995.
            </p>
            <div className="flex gap-6">
              <Instagram className="text-muted hover:text-accent transition-colors" size={20} />
              <Facebook className="text-muted hover:text-accent transition-colors" size={20} />
              <Twitter className="text-muted hover:text-accent transition-colors" size={20} />
            </div>
          </div>

          <div className="space-y-8">
            <h5 className="text-accent font-bold text-[11px] tracking-[0.5em] uppercase">Navigation</h5>
            <ul className="space-y-4 text-sm tracking-widest text-ivory/60">
              {/* Corrected: Use scrollToSection instead of window.scrollTo */}
              <li><button onClick={() => scrollToSection('home')} className="hover:text-accent">Home</button></li>
              <li><button onClick={() => scrollToSection('menu')} className="hover:text-accent">Signature Menu</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-accent">Our Story</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-accent">Contact</button></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="text-accent font-bold text-[11px] tracking-[0.5em] uppercase">Connect</h5>
            <div className="space-y-4">
              <p className="text-xl font-heading font-bold text-ivory">0320 7186800</p>
              <p className="text-xl font-heading font-bold text-ivory">+92 316 1100011</p>
              <p className="text-muted text-[10px] tracking-widest uppercase opacity-50 font-bold">Open: 12 PM - 12 AM</p>
            </div>
          </div>

          <div className="space-y-8">
            <h5 className="text-accent font-bold text-[11px] tracking-[0.5em] uppercase">Find Us</h5>
            <p className="text-xl font-heading italic text-ivory leading-relaxed">Liberty Market, Sialkot Road, Gujranwala, Pakistan</p>
            <div className="h-[1px] w-full bg-white/5"></div>
            <p className="text-muted text-[10px] tracking-widest uppercase font-bold">The City's Culinary Heart</p>
          </div>
        </div>
        
        <div className="max-w-[1300px] mx-auto pt-20 mt-20 border-t border-white/5 text-center leading-[3] md:leading-[4]">
  <p className="text-[10px] tracking-[0.8em] md:tracking-[1em] uppercase text-muted">
    © 2026 CHILLI CHOPPER FAMILY RESTAURANT.
  </p>
  <p className="text-[10px] tracking-[0.8em] md:tracking-[1em] uppercase text-accent font-bold mt-2">
    Powered By AM Stack
  </p>
</div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { 
  Menu as MenuIcon, 
  X, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  Star, 
  Flame,
  ChefHat,
  Utensils,
  MessageCircle,
  Play
} from 'lucide-react';

// --- Instagram and Facebook SVG replacements (lucide-react version compatibility fix) ---
const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="3"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const FacebookIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

// --- Placeholder Images (Using Unsplash for high-quality food/restaurant vibes) ---
const IMAGES = {
  heroVideoBg: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
  heroGrill: "https://images.unsplash.com/photo-1544025162-83141f237f37?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
  aboutInterior: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  aboutFood: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  menuBiryani: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  menuTandoori: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGFuZG9vcmklMjBjaGlja2VufGVufDB8fDB8fHww",
  menuWazwan: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  menuPizza: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  menuKebab: "https://plus.unsplash.com/premium_photo-1661310177352-f586bf23a403?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2ViYWJ8ZW58MHx8MHx8fDA%3D",
  gallery1: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D",
  gallery2: "https://images.unsplash.com/photo-1683703307758-bc49dd8897f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmVzdHJhdW50fGVufDB8fDB8fHww",
  gallery3: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D",
  gallery4: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  gallery5: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  gallery6: "https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
};

// --- Custom Hooks ---

const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return mousePosition;
};

// --- Particle Components ---

const EmberParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-orange-500 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(1px)',
            boxShadow: '0 0 10px 2px rgba(255, 165, 0, 0.8)',
          }}
          animate={{
            y: [0, -100 - Math.random() * 200],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, 1, 0],
            scale: [0, Math.random() * 2 + 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

// --- UI Components ---

const GlowingButton = ({ children, onClick, primary = true, className = "", icon }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative overflow-hidden group flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium tracking-wide transition-all duration-300 ${
        primary 
          ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-[0_0_20px_rgba(234,88,12,0.4)] hover:shadow-[0_0_30px_rgba(234,88,12,0.6)]' 
          : 'bg-transparent border border-orange-500/30 text-orange-50 hover:bg-orange-500/10 backdrop-blur-sm'
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10">{icon}</span>}
      {primary && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        />
      )}
    </motion.button>
  );
};

const SectionHeading = ({ title, subtitle, centered = true }) => (
  <div className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-4 mb-4 justify-center"
    >
      {centered && <div className="h-px w-12 bg-gradient-to-r from-transparent to-orange-500" />}
      <span className="text-orange-500 font-medium tracking-[0.2em] uppercase text-sm flex items-center gap-2">
        <Flame size={16} className="text-orange-500 animate-pulse" />
        {subtitle}
        <Flame size={16} className="text-orange-500 animate-pulse" />
      </span>
      {centered && <div className="h-px w-12 bg-gradient-to-l from-transparent to-orange-500" />}
    </motion.div>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight"
    >
      {title}
    </motion.h2>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'Menu', 'About', 'Gallery', 'Reservations', 'Contact'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex flex-col items-center z-50">
          <span className="font-serif text-2xl md:text-3xl text-white tracking-widest font-bold">
            KIYAAN
          </span>
          <span className="text-[10px] md:text-xs text-orange-500 tracking-[0.3em] uppercase mt-1">
            Restaurant & Grills
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-gray-300 hover:text-white text-sm font-medium tracking-wider uppercase transition-colors relative group"
            >
              {link}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-600 to-amber-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#reservations" className="text-white hover:text-orange-500 transition-colors">
            <span className="text-sm font-medium uppercase tracking-wider hidden lg:block border border-white/20 px-4 py-2 rounded-full hover:border-orange-500/50 hover:bg-orange-500/10">Book Table</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 py-8 px-6 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-serif text-gray-300 hover:text-orange-500 transition-colors"
              >
                {link}
              </a>
            ))}
            <div className="w-full h-px bg-white/10 my-4"></div>
            <GlowingButton className="w-full" onClick={() => setMobileMenuOpen(false)}>
              Reserve a Table
            </GlowingButton>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video/Image Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: y1 }}
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.15)_0%,transparent_60%)] z-10" />
        <img 
          src={IMAGES.heroGrill} 
          alt="Premium Grill" 
          className="w-full h-full object-cover opacity-60 scale-105"
        />
      </motion.div>

      <EmberParticles />

      {/* Content */}
      <motion.div 
        className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-20"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 flex justify-center"
        >
          <span className="px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-md text-orange-400 text-xs font-semibold tracking-widest uppercase flex items-center gap-2">
            <Flame size={14} className="animate-pulse" />
            Srinagar's Premier Grillhouse
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-[1.1] drop-shadow-2xl"
        >
          Where Taste <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-amber-400 italic">
            Meets Fire
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Experience authentic Kashmiri flavors, premium grills, rich biryanis, and unforgettable dining in the heart of Srinagar.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <GlowingButton onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
            Explore Menu
          </GlowingButton>
          <GlowingButton primary={false} onClick={() => document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' })}>
            Reserve a Table
          </GlowingButton>
        </motion.div>
      </motion.div>

      
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-orange-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-red-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading title="A Culinary Journey in Srinagar" subtitle="Our Story" centered={false} />
            
            <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
              <p>
                Nestled in the scenic beauty of Srinagar, Kiyaan Restaurant & Grills is born from a passion for fire-cooked perfection and authentic Kashmiri hospitality. We are more than just a restaurant; we are a destination for those who appreciate the finer details of flavor.
              </p>
              <p>
                Our master chefs combine traditional Kashmiri techniques with modern culinary artistry. From the rich, aromatic layers of our signature Biryani to the smoky, tender perfection of our premium grills and Wazwan, every dish tells a story of quality and dedication.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6 mt-6 border-t border-white/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-orange-500/10 text-orange-500">
                    <ChefHat size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Master Chefs</h4>
                    <p className="text-sm">Expertly crafted recipes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-orange-500/10 text-orange-500">
                    <Utensils size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Premium Grills</h4>
                    <p className="text-sm">Finest cuts, perfect char.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Grid */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <img src={IMAGES.aboutInterior} alt="Restaurant Interior" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-12 -left-12 w-2/3 rounded-2xl overflow-hidden aspect-square border-4 border-zinc-950 shadow-2xl hidden md:block"
            >
              <img src={IMAGES.aboutFood} alt="Signature Dish" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

const menuCategories = ["All", "Grills", "Wazwan", "Biryani", "Fast Food"];
const menuItems = [
  { id: 1, name: "Special Seekh Kebabs", category: "Grills", price: "₹450", desc: "Succulent minced meat with aromatic spices, charcoal grilled.", img: IMAGES.menuKebab },
  { id: 2, name: "Wazwan Platter", category: "Wazwan", price: "₹1800", desc: "A royal feast featuring Tabakh Maaz, Rogan Josh, and Rista.", img: IMAGES.menuWazwan },
  { id: 3, name: "Kiyaan Special Biryani", category: "Biryani", price: "₹550", desc: "Aromatic basmati rice cooked with tender mutton and saffron.", img: IMAGES.menuBiryani },
  { id: 4, name: "Creamy Tandoori Chicken", category: "Grills", price: "₹600", desc: "Whole chicken marinated in rich cream and yogurt, roasted to perfection.", img: IMAGES.menuTandoori },
  { id: 5, name: "Chicken Blast Pizza", category: "Fast Food", price: "₹480", desc: "Loaded with grilled chicken, cheese, and our secret fiery sauce.", img: IMAGES.menuPizza },
  { id: 6, name: "Mutton Tikka", category: "Grills", price: "₹500", desc: "Spicy and tender mutton chunks grilled over open fire.", img: IMAGES.heroGrill },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-black relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="Culinary Masterpieces" subtitle="Our Menu" />

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm tracking-wider transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(234,88,12,0.5)]' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group rounded-2xl bg-zinc-900/50 border border-white/5 overflow-hidden hover:border-orange-500/30 transition-colors backdrop-blur-sm"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  <div className="absolute bottom-4 right-4 bg-orange-600 text-white font-bold px-3 py-1 rounded-full text-sm">
                    {item.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif text-white group-hover:text-orange-400 transition-colors">{item.name}</h3>
                  </div>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-6">{item.desc}</p>
                  
                  <button className="w-full py-3 rounded-xl border border-white/10 text-white flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all group/btn">
                    <span>Order via WhatsApp</span>
                    <MessageCircle size={16} className="group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
           <GlowingButton primary={false} className="mx-auto">
             View Full Menu PDF
           </GlowingButton>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
         <img src={IMAGES.gallery1} alt="Ambiance" className="w-full h-full object-cover" style={{ position: 'absolute' }}/>
         <div className="absolute inset-0 bg-black/80 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="More Than Just Dining" subtitle="The Experience" />
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            { title: "Premium Ambiance", desc: "Luxurious interiors designed for comfort, perfect for family dinners and special celebrations.", icon: <Star size={32} className="text-amber-400" /> },
            { title: "Fire & Grill", desc: "Witness the culinary art of our live grills, where premium cuts meet dancing flames.", icon: <Flame size={32} className="text-orange-500" /> },
            { title: "Authentic Flavors", desc: "Secret family recipes and rich Kashmiri spices brought to life by master chefs.", icon: <ChefHat size={32} className="text-red-400" /> }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-black/40 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:border-orange-500/30 transition-colors group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="mb-6 inline-block p-4 rounded-full bg-white/5 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-serif text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [IMAGES.gallery2, IMAGES.gallery3, IMAGES.gallery4, IMAGES.gallery5, IMAGES.gallery6];

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Moments at Kiyaan" subtitle="Gallery" />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-xl group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
            >
              <div className={`aspect-[4/3] ${i === 0 ? 'h-full' : ''}`}>
                <img 
                  src={img} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-white text-xs tracking-widest">VIEW</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Aisha M.", text: "The Wazwan platter is absolutely divine! The best I've had in Srinagar. The ambiance makes it perfect for family dinners." },
    { name: "Tariq S.", text: "Their grilled items are unmatched. The smoke flavor is perfect. Highly recommend the Creamy Tandoori Chicken." },
    { name: "Faizan K.", text: "Premium quality food and exceptional service. Kiyaan has quickly become our favorite spot in the city." }
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[300px] bg-orange-600/10 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
         <SectionHeading title="Guest Experiences" subtitle="Reviews" />
         
         <div className="grid md:grid-cols-3 gap-8 mt-16">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-zinc-900/40 p-8 rounded-2xl border border-white/5 relative"
              >
                <div className="flex gap-1 mb-6 text-amber-500">
                  {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <span className="text-white font-medium">{review.name}</span>
                </div>
              </motion.div>
            ))}
         </div>
      </div>
    </section>
  );
};

const Reservations = () => {
  return (
    <section id="reservations" className="py-24 bg-black relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">Book a Table</h2>
            <p className="text-gray-400 mb-8">Reserve your spot for an unforgettable dining experience.</p>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone</label>
                  <input type="tel" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="Your Number" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Date</label>
                  <input type="date" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Guests</label>
                  <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors appearance-none">
                    {[1,2,3,4,5,6,7,8,"8+"].map(n => <option key={n} value={n}>{n} People</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Special Requests</label>
                <textarea rows="3" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="Any preferences?"></textarea>
              </div>
              
              <GlowingButton className="w-full" onClick={() => {}}>
                Confirm Reservation
              </GlowingButton>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <SectionHeading title="Get in Touch" subtitle="Contact" centered={false} />
            
            <div className="space-y-8 mt-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white mb-1">Location</h4>
                  <p className="text-gray-400">Main Square, near Dal Lake<br/>Srinagar, Jammu & Kashmir 190001</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white mb-1">Contact</h4>
                  <p className="text-gray-400">+91 98765 43210<br/>hello@kiyaanrestaurant.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white mb-1">Hours</h4>
                  <p className="text-gray-400">Monday - Sunday<br/>12:00 PM - 11:30 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-12 flex gap-4">
              <button className="flex-1 py-4 rounded-xl border border-orange-500/30 text-orange-400 hover:bg-orange-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                <MessageCircle size={20} />
                <span>WhatsApp</span>
              </button>
              <button className="flex-1 py-4 rounded-xl border border-white/10 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2">
                <MapPin size={20} />
                <span>Directions</span>
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <span className="font-serif text-3xl text-white tracking-widest font-bold mb-2 block">
              KIYAAN
            </span>
            <span className="text-xs text-orange-500 tracking-[0.3em] uppercase mb-6 block">
              Restaurant & Grills
            </span>
            <p className="text-gray-400 max-w-sm mb-6">
              Srinagar's premier destination for authentic flavors, premium grills, and luxurious dining experiences.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-orange-500 transition-colors">
                <InstagramIcon size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-orange-500 transition-colors">
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'Menu', 'About', 'Gallery', 'Reservations'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-orange-500 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Refund Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2026 Kiyaan Restaurant & Grills. All rights reserved.</p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Flame size={14} className="text-orange-500 mx-1" /> in Srinagar
          </p>
        </div>
      </div>
    </footer>
  );
};

const CustomCursor = () => {
  const mousePosition = useMousePosition();
  
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-orange-500 rounded-full mix-blend-screen pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-orange-500/50 rounded-full mix-blend-screen pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
        }}
        transition={{ type: "tween", ease: "circOut", duration: 0.3 }}
      />
    </>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black min-h-screen text-slate-50 selection:bg-orange-500/30 selection:text-orange-200 font-sans">
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 to-amber-400 origin-left z-[100]"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {loading ? (
          <motion.div 
            key="loader"
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[200] bg-zinc-950 flex flex-col items-center justify-center"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="mb-8"
            >
              <Flame size={48} className="text-orange-500" />
            </motion.div>
            <div className="font-serif text-3xl text-white tracking-[0.3em] font-bold overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="block"
              >
                KIYAAN
              </motion.span>
            </div>
            <div className="mt-4 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-orange-600 to-amber-400"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <main>
              <Hero />
              <About />
              <Menu />
              <Experience />
              <Gallery />
              <Testimonials />
              <Reservations />
            </main>
            <Footer />

            {/* Floating WhatsApp Button */}
            <motion.a
              href="#"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-shadow"
            >
              <MessageCircle size={32} />
              <span className="absolute inset-0 rounded-full border-2 border-green-500 animate-ping opacity-75"></span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
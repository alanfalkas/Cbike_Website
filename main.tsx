import { 
  Bike, 
  Wrench, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Zap,
  ShoppingBag,
  Menu,
  X,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

const FEATURED_BIKES = [
  {
    id: 1,
    name: "Summit Pro Carbon",
    category: "Mountain",
    price: "$4,299",
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&q=80&w=800",
    rating: 4.9
  },
  {
    id: 2,
    name: "AeroStream X",
    category: "Road",
    price: "$3,850",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800",
    rating: 4.8
  },
  {
    id: 3,
    name: "Urban Glide E-Bike",
    category: "Electric",
    price: "$2,499",
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77891?auto=format&fit=crop&q=80&w=800",
    rating: 4.7
  }
];

const SERVICES = [
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Professional Tune-up",
    description: "Complete inspection and adjustment of all mechanical systems for peak performance."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Warranty Repairs",
    description: "Authorized service center for leading brands. We handle your claims with care."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "E-Bike Specialist",
    description: "Certified technicians for Bosch, Shimano, and Specialized motor systems."
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg">
              <Bike className="w-6 h-6 text-white" />
            </div>
            <span className={`text-xl font-display font-extrabold tracking-tighter ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              VELOCITY
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Bikes', 'Services', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-sm font-medium hover:text-brand-500 transition-colors ${scrolled ? 'text-slate-600' : 'text-white/90'}`}
              >
                {item}
              </a>
            ))}
            <button className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-brand-600/20 active:scale-95">
              Shop Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className={scrolled ? 'text-slate-900' : 'text-white'} /> : <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Bikes', 'Services', 'About', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-2xl font-display font-bold text-slate-900"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold text-lg">
                Shop Online
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1532298229144-0ee0c9e9ad58?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Hero background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-brand-600/20 backdrop-blur-sm border border-brand-500/30 text-brand-400 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-6">
              EST. 1998 • PREMIUM CYCLING
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8">
              Ride the <span className="text-brand-500">Future</span> of Cycling
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-lg leading-relaxed">
              From elite carbon racers to rugged mountain explorers, find your perfect ride and experience world-class service at VeloCity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 group">
                Explore Collection
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg transition-all">
                Book a Service
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Featured Bikes */}
      <section id="bikes" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">Featured Collection</h2>
              <p className="text-slate-600 max-w-xl">
                Hand-picked selection of our most popular models, engineered for performance and comfort.
              </p>
            </div>
            <button className="text-brand-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Models <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_BIKES.map((bike, index) => (
              <motion.div
                key={bike.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={bike.image} 
                    alt={bike.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider">
                      {bike.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(bike.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} />
                    ))}
                    <span className="text-xs font-bold text-slate-400 ml-1">{bike.rating}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{bike.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-display font-extrabold text-brand-600">{bike.price}</span>
                    <button className="p-3 bg-slate-100 hover:bg-brand-600 hover:text-white rounded-2xl transition-colors">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&q=80&w=1000" 
                  alt="Workshop"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-brand-600 p-8 rounded-3xl text-white hidden md:block max-w-xs shadow-2xl">
                <h4 className="text-2xl font-bold mb-2">Expert Service</h4>
                <p className="text-brand-100 text-sm">Our mechanics have over 50 years of combined experience in high-end bicycle maintenance.</p>
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl text-slate-900 mb-8">More Than Just a Shop</h2>
              <p className="text-slate-600 text-lg mb-12 leading-relaxed">
                We're a full-service cycling hub. Whether you need a simple flat fix or a complete custom build, our certified technicians treat every bike like their own.
              </p>
              <div className="space-y-8">
                {SERVICES.map((service, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center">
                      {service.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h4>
                      <p className="text-slate-600">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-12 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-bold transition-all">
                Book Service Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Bikes Sold", value: "15k+" },
              { label: "Expert Mechanics", value: "12" },
              { label: "Happy Riders", value: "25k+" },
              { label: "Years Experience", value: "25" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-display font-extrabold text-white mb-2">{stat.value}</div>
                <div className="text-brand-100 font-medium uppercase tracking-wider text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section id="contact" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 md:p-16">
                <h2 className="text-4xl font-bold text-slate-900 mb-8">Visit Our Shop</h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-brand-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-slate-900">Location</h4>
                      <p className="text-slate-600">123 Cycling Way, Bike District<br />San Francisco, CA 94103</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-brand-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-slate-900">Hours</h4>
                      <p className="text-slate-600">Mon - Fri: 9:00 AM - 7:00 PM<br />Sat: 10:00 AM - 6:00 PM<br />Sun: Closed</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-brand-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-slate-900">Contact</h4>
                      <p className="text-slate-600">hello@velocitybikes.com<br />(555) 123-4567</p>
                    </div>
                  </div>
                </div>
                <div className="mt-12 flex gap-4">
                  <a href="#" className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 hover:bg-brand-600 hover:text-white transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 hover:bg-brand-600 hover:text-white transition-all">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 hover:bg-brand-600 hover:text-white transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="h-[400px] lg:h-auto bg-slate-200 relative">
                {/* Placeholder for map */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                  <div className="text-center p-8">
                    <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">Interactive Map Integration</p>
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&q=80&w=1000" 
                  alt="Store front"
                  className="w-full h-full object-cover opacity-50 grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-brand-600 p-2 rounded-lg">
                  <Bike className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-display font-extrabold tracking-tighter">
                  VELOCITY
                </span>
              </div>
              <p className="text-slate-400 max-w-sm leading-relaxed">
                Empowering cyclists since 1998 with premium gear and unparalleled expertise. Join our community and ride with confidence.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Shop All Bikes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Service Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Custom Builds</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Financing Options</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Newsletter</h4>
              <p className="text-slate-400 text-sm mb-4">Get the latest gear news and ride events.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-500"
                />
                <button className="bg-brand-600 p-2 rounded-xl">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <p>© 2026 VeloCity Bike Shop. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
              <a href="#" className="hover:text-slate-300">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

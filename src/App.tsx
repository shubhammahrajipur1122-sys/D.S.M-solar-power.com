/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Sun, 
  Battery, 
  Home, 
  Building2, 
  ShieldCheck, 
  TrendingDown, 
  Leaf, 
  Award, 
  Plus, 
  Lock,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Upload,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Plant {
  title: string;
  capacity: string;
  type: string;
  image: string;
}

interface GalleryImage {
  url: string;
  title: string;
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([
    { url: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800', title: 'Residential Installation' },
    { url: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&q=80&w=800', title: 'Industrial Array - Saifai' },
    { url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800', title: 'Rural Solar Farm' },
    { url: 'https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800', title: 'Smart Grid Connect' },
    { url: 'https://images.unsplash.com/photo-1509390812367-36e4f3f4b7da?auto=format&fit=crop&q=80&w=800', title: 'Saifai Sports Complex' },
    { url: 'https://images.unsplash.com/photo-1624391166303-34e85d9afcaa?auto=format&fit=crop&q=80&w=800', title: 'Industrial Rooftop' },
    { url: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=800', title: 'Agriculture Pump Solar' },
    { url: 'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800', title: 'Residential Net Metering' },
  ]);

  const CONTACT_PHONES = ["+91 83819 73752", "+91 96955 54076"];

  const services: Service[] = [
    {
      title: "Residential Solar",
      description: "Custom-designed solar solutions for homes of all sizes. Reduce your monthly electricity bills by up to 90% and increase property value significantly.",
      icon: <Home className="w-6 h-6 text-yellow-500" />
    },
    {
      title: "Commercial Solar",
      description: "High-yield industrial installations designed to maximize ROI for warehouses, factories, and office complexes. We handle everything from design to grid synchronization.",
      icon: <Building2 className="w-6 h-6 text-yellow-500" />
    },
    {
      title: "Maintenance & Support",
      description: "24/7 performance monitoring, regular panel cleaning, and maintenance services to ensure your energy production remains at peak efficiency year-round.",
      icon: <ShieldCheck className="w-6 h-6 text-yellow-500" />
    }
  ];

  const benefits = [
    {
      title: "Maximum Cost Savings",
      description: "Drastically reduce your monthly electricity overhead from day one with net-metering technology.",
      icon: <TrendingDown className="w-6 h-6 text-green-500" />
    },
    {
      title: "Positive Environmental Impact",
      description: "Offset tons of CO2 emissions annually and contribute directly to a sustainable global future.",
      icon: <Leaf className="w-6 h-6 text-green-500" />
    },
    {
      title: "Energy Independence",
      description: "Shield your home or business from rising utility costs and grid power outages.",
      icon: <Battery className="w-6 h-6 text-green-500" />
    }
  ];

  const feedbacks = [
    {
      name: "Rajesh Kumar",
      location: "Sultanpur",
      text: "Exceptional service from the SolarBright team. The installation was quick, and my electricity bill has already dropped significantly!",
      image: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&q=80&w=400",
      rating: 5
    },
    {
      name: "Anita Singh",
      location: "Lucknow",
      text: "The industrial installation they did for our factory was top-notch. Very professional engineers and high-quality equipment used.",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=400",
      rating: 5
    },
    {
      name: "Suresh Yadav",
      location: "Saifai",
      text: "SolarBright installed a 100kW plant at our cold storage. The output is exactly as promised. Highly recommend for large projects.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      rating: 5
    },
    {
      name: "Priyanka Mishra",
      location: "Amethi",
      text: "Friendly staff and clean work. They even helped with the subsidy paperwork, which was a huge relief.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
      rating: 5
    }
  ];

  const certifications = [
    { name: "MNRE Certified", logo: "https://www.mnre.gov.in/sites/default/files/logo.png" },
    { name: "ISO 9001:2015", logo: "Placeholder Logo" },
    { name: "Top Regional Installer 2023", logo: "Award Logo" }
  ];

  const powerPlants: Plant[] = [
    {
      title: "Residential Eco-System",
      capacity: "50kW",
      type: "Residential",
      image: "https://images.unsplash.com/photo-1466611653911-954ff21276d3?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Industrial Solar Hub",
      capacity: "1MW",
      type: "Commercial",
      image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Solar Horizon Farm",
      capacity: "10MW",
      type: "Utility Scale",
      image: "https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (password === 'admin123') {
      setIsAdmin(true);
      setShowLogin(false);
      setPassword('');
    } else {
      setLoginError('Invalid admin password');
      setPassword('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setGalleryImages([...galleryImages, { 
            url: event.target.result as string, 
            title: 'Uploaded Image' 
          }]);
        }
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Power Plants', href: '#plants' },
    { name: 'Feedback', href: '#feedback' },
    { name: 'Admin', href: '#admin' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                <Sun className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-neutral-900">Solar<span className="text-yellow-500">Bright</span></span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium text-neutral-600 hover:text-yellow-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col items-end">
                {CONTACT_PHONES.map(phone => (
                  <a 
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 text-xs font-bold text-neutral-900 hover:text-yellow-600 transition-colors"
                  >
                    <Phone className="w-3 h-3 text-yellow-500" />
                    {phone}
                  </a>
                ))}
              </div>
            </nav>

            {/* Mobile Nav Toggle */}
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-4 md:hidden"
          >
            <nav className="flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-2xl font-bold text-neutral-900"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-4 items-center">
                {CONTACT_PHONES.map(phone => (
                  <a 
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 px-8 py-3 bg-yellow-400 text-neutral-900 rounded-full text-lg font-bold"
                  >
                    <Phone className="w-5 h-5" />
                    {phone}
                  </a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-white overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-yellow-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6"
                >
                  <Award className="w-3 h-3" />
                  Top Rated Solar Installer 2024
                </motion.div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight"
                >
                  Empower Your World with <span className="text-yellow-500">Clean Energy</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-neutral-600 mb-8 max-w-lg leading-relaxed"
                >
                  Professional solar installation services tailored for your home and business. Start saving today while building a greener tomorrow.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <button className="px-8 py-4 bg-yellow-400 text-neutral-900 rounded-xl font-bold hover:bg-yellow-500 transition-all shadow-lg shadow-yellow-200 flex items-center justify-center gap-2 group">
                    Get a Quote
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="px-8 py-4 bg-white border border-neutral-200 text-neutral-900 rounded-xl font-bold hover:bg-neutral-50 transition-all flex items-center justify-center gap-2">
                    View Projects
                  </button>
                </motion.div>
              </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl skew-y-1">
                  <img 
                    src="https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=1200" 
                    alt="Solar Panel Installation"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Float elements */}
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-neutral-100 hidden sm:block">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <TrendingDown className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500 font-medium tracking-tight">Avg. Bill Savings</p>
                      <p className="text-2xl font-bold text-neutral-900">75% OFF</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold text-yellow-500 uppercase tracking-widest mb-2">Our Services</h2>
              <h3 className="text-4xl font-bold tracking-tight text-neutral-900">Comprehensive Solar Solutions</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div 
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group"
                >
                  <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-neutral-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Benefits Sub-section */}
            <div className="mt-24 bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-neutral-100">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h4 className="text-3xl font-bold mb-6">Why Choose Solar?</h4>
                  <p className="text-neutral-600 mb-8 leading-relaxed">
                    Switching to solar isn't just about saving money; it's about investing in a cleaner, more sustainable future while gaining energy independence.
                  </p>
                  <div className="space-y-6">
                    {benefits.map((benefit) => (
                      <div key={benefit.title} className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                          {benefit.icon}
                        </div>
                        <div>
                          <h5 className="font-bold text-neutral-900">{benefit.title}</h5>
                          <p className="text-sm text-neutral-500">{benefit.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-100">
                    <img src="https://images.unsplash.com/photo-1466611653911-954ff21276d3?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-100 translate-y-8">
                    <img src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Band */}
        <section className="bg-yellow-400 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-80">
              {certifications.map((cert) => (
                <div key={cert.name} className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all cursor-default">
                  <Award className="w-8 h-8 text-neutral-900" />
                  <span className="font-bold text-neutral-900 tracking-tight uppercase text-sm">{cert.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <h2 className="text-sm font-bold text-yellow-500 uppercase tracking-widest mb-2">Portfolio</h2>
                <h3 className="text-4xl font-bold tracking-tight text-neutral-900">Recent Installations</h3>
              </div>
              <p className="text-neutral-500 max-w-xs text-sm">
                A showcase of our highest-quality residential and industrial solar projects.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {galleryImages.map((img, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <p className="text-white font-bold">{img.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Power Plants Section */}
        <section id="plants" className="py-24 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold text-yellow-500 uppercase tracking-widest mb-2">Infrastructure</h2>
              <h3 className="text-4xl font-bold tracking-tight text-neutral-900">Solar Power Plants</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {powerPlants.map((plant, index) => (
                <div key={plant.title} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-neutral-100">
                  <div className="h-48 overflow-hidden">
                    <img src={plant.image} alt={plant.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8">
                    <div className="inline-flex px-3 py-1 bg-neutral-100 text-neutral-500 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4">
                      {plant.type}
                    </div>
                    <h4 className="text-xl font-bold mb-2">{plant.title}</h4>
                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-neutral-100">
                      <span className="text-neutral-500 text-sm">Total Capacity</span>
                      <span className="text-yellow-500 font-bold">{plant.capacity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feedback Section */}
        <section id="feedback" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold text-yellow-500 uppercase tracking-widest mb-2">Testimonials</h2>
              <h3 className="text-4xl font-bold tracking-tight text-neutral-900">What Our Clients Say</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {feedbacks.map((feedback, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-neutral-50 p-8 rounded-3xl border border-neutral-100 flex flex-col md:flex-row gap-8 items-center md:items-start"
                >
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg">
                    <img src={feedback.image} alt={feedback.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex justify-center md:justify-start gap-1 mb-4 text-yellow-500">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <Sun key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-neutral-600 italic mb-6 leading-relaxed">"{feedback.text}"</p>
                    <div>
                      <p className="font-bold text-neutral-900">{feedback.name}</p>
                      <p className="text-sm text-neutral-500">{feedback.location}, Uttar Pradesh</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Admin Section */}
        <section id="admin" className="py-24 bg-white border-t border-neutral-100">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6 text-neutral-400">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Admin Portal</h2>
            <p className="text-neutral-500 mb-8">Access restricted to authorized personnel only.</p>
            
            {!isAdmin ? (
              <div className="max-w-md mx-auto">
                <form onSubmit={handleLogin} className="flex flex-col sm:flex-row gap-4 mb-4">
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Admin Password" 
                    className="flex-1 px-6 py-4 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
                  />
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-all"
                  >
                    Login
                  </button>
                </form>
                {loginError && (
                  <p className="text-red-500 text-sm font-medium">{loginError}</p>
                )}
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-neutral-50 p-8 rounded-3xl border-2 border-dashed border-neutral-200"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Upload New Project</h4>
                    <p className="text-sm text-neutral-500 mb-6 font-medium">Add a photo to the live gallery</p>
                  </div>
                  <label className="px-8 py-3 bg-white border border-neutral-200 text-neutral-900 rounded-xl font-bold cursor-pointer hover:bg-neutral-50 transition-all flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Select Image
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                  </label>
                  <button 
                    onClick={() => setIsAdmin(false)}
                    className="mt-4 text-sm text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                  <Sun className="w-5 h-5 text-neutral-900" />
                </div>
                <span className="text-xl font-bold tracking-tight">SolarBright</span>
              </div>
              <p className="text-neutral-400 max-w-sm mb-8 leading-relaxed">
                Leading the way in clean energy transitions. We provide world-class solar engineering for homes and businesses across the nation.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-neutral-900 transition-all cursor-pointer">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-neutral-900 transition-all cursor-pointer">
                  <Phone className="w-5 h-5" />
                </div>
              </div>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-neutral-500">Quick Links</h5>
              <ul className="space-y-4 text-neutral-400 text-sm">
                <li><a href="#home" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="#plants" className="hover:text-white transition-colors">Locations</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-neutral-500">Connect</h5>
              <ul className="space-y-4 text-neutral-400 text-sm">
                {CONTACT_PHONES.map(phone => (
                  <li key={phone} className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-yellow-500" />
                    <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">{phone}</a>
                  </li>
                ))}
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-yellow-500" />
                  <a href="mailto:Shubhamahrajpur@gmail.com" className="hover:text-white transition-colors">Shubhamahrajpur@gmail.com</a>
                </li>
                <li className="flex items-center gap-3 text-neutral-400">
                  <MapPin className="w-4 h-4 text-yellow-500" />
                  Sultanpur, Uttar Pradesh, India
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-neutral-800 text-center text-xs text-neutral-500 font-medium tracking-wider">
            © 2024 SOLARBRIGHT INSTALLATIONS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}

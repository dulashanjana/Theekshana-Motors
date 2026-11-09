"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Wrench, ShieldCheck, MapPin, Calendar, Package, ShoppingBag } from "lucide-react";
import Services from "./components/Services";
import Contact from "./components/Contact";
import BookingModal from "./components/BookingModal";
import AdminLoginModal from "./components/AdminLoginModal";
import ShopStatusBanner from "./components/ShopStatusBanner";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import TypewriterText from "./components/TypewriterText";
import { useCartStore } from "@/lib/useCartStore";

// Background images list for the services section
const serviceBgImages = [
  "/images/bg-1.webp",
  "/images/bg-2.webp",
  "/images/bg-3.webp",
];

export default function HomePage() {
  const router = useRouter();

  // Cart & E-commerce Modal States
  const { cart } = useCartStore();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Total item count in cart for live badge
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Booking Modal Control States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  // Admin Toggle States
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Triple Click Handling States
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Services Background Image Slider State
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBgIndex((prevIndex) => (prevIndex + 1) % serviceBgImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Logo Click Handler (Detect Triple Click)
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    clickCountRef.current += 1;

    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    if (clickCountRef.current === 3) {
      setIsAdminModalOpen(true);
      clickCountRef.current = 0;
    } else {
      clickTimerRef.current = setTimeout(() => {
        clickCountRef.current = 0;
      }, 500);
    }
  };

  // Smooth scroll handler
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Open Booking Modal
  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) setSelectedService(serviceName);
    else setSelectedService("General Booking");
    setIsModalOpen(true);
  };

  // Open Checkout Modal from Cart Drawer
  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Admin login success redirect
  const handleAdminLoginSuccess = () => {
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans overflow-x-hidden scroll-smooth">
      {/* ---------------- NAVIGATION BAR ---------------- */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* LOGO WITH TRIPLE TAP DETECTOR */}
          <div onClick={handleLogoClick} className="cursor-pointer select-none">
            <div className="flex items-center gap-1 group">
              <span className="text-2xl font-black tracking-tighter text-red-600 group-hover:text-red-700 transition">
                THEEKSHANA
              </span>
              <span className="text-2xl font-black tracking-tighter text-slate-900">
                MOTORS<span className="text-red-600">//</span>
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-bold text-sm tracking-wider uppercase text-slate-700">
            <a href="#home" onClick={(e) => scrollToSection(e, "home")} className="text-red-600 hover:text-red-700 transition cursor-pointer">
              Home
            </a>
            <a href="#services" onClick={(e) => scrollToSection(e, "services")} className="hover:text-red-600 transition cursor-pointer">
              Services
            </a>
            {/* SPARE PARTS ROUTE LINK */}
            <Link href="/spare-parts" className="hover:text-red-600 transition cursor-pointer flex items-center gap-1">
              Spare Parts
            </Link>
            <a href="#about" onClick={(e) => scrollToSection(e, "about")} className="hover:text-red-600 transition cursor-pointer">
              About Us
            </a>
            <a href="#contact" onClick={(e) => scrollToSection(e, "contact")} className="hover:text-red-600 transition cursor-pointer">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {/* CART ICON BUTTON WITH LIVE BADGE */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 transition cursor-pointer"
              title="View Cart"
            >
              <ShoppingBag className="w-5 h-5 text-red-600" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-md">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* BOOK NOW BUTTON */}
            <button
              onClick={() => handleOpenBooking("General Booking")}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg uppercase tracking-wider text-xs sm:text-sm shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Now &gt;
            </button>
          </div>
        </div>
      </header>

      {/* ---------------- HERO SECTION ---------------- */}
      <section id="home" className="relative h-screen w-full bg-slate-900 overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover scale-105 opacity-50 filter brightness-90">
            <source src="/videos/garage-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-black/70" />
        </div>

        {/* RED DIAGONAL ACCENT BAR */}
        <div className="absolute inset-y-0 right-1/3 w-24 bg-red-600/50 z-0 hidden lg:block transform -skew-x-12 translate-x-12 shadow-xl backdrop-blur-xs pointer-events-none" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8 h-full flex flex-col justify-between">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
            
            {/* LEFT CONTENT CONTAINER WITH TYPEWRITER EFFECT */}
            <motion.div 
              initial={{ opacity: 0, x: -120 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-white relative z-10"
            >
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/90 text-white text-xs font-bold uppercase tracking-widest rounded-sm"
              >
                <MapPin className="w-3.5 h-3.5" /> Premier Auto Care Hub
              </motion.div>
              
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white drop-shadow-md min-h-[120px] sm:min-h-[150px]">
                <TypewriterText text="THEEKSHANA" speed={80} delay={0.2} /> <br />
                <TypewriterText text="MOTORS" speed={80} delay={1.2} className="text-red-500" />
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 font-medium max-w-xl leading-relaxed min-h-[80px]">
                <TypewriterText 
                  text="Your premier hub for all automotive needs. Advanced diagnostics, precision engine tuning, and comprehensive servicing."
                  speed={25}
                  delay={1.9}
                  showCursor={false}
                />
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => handleOpenBooking()}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-lg uppercase tracking-wider text-sm shadow-xl transition transform hover:-translate-y-1 inline-flex items-center gap-2 cursor-pointer"
                >
                  Book Appointment &gt;
                </button>
                <Link
                  href="/spare-parts"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold px-8 py-4 rounded-lg uppercase tracking-wider text-sm transition cursor-pointer inline-flex items-center gap-2"
                >
                  <Package className="w-4 h-4" /> Spare Parts Catalog
                </Link>
              </div>
            </motion.div>

            {/* FLOATING STATS CARD */}
            <motion.div 
              initial={{ opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="lg:col-span-5 relative z-10"
            >
              <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/60 p-8 rounded-2xl shadow-2xl text-white space-y-6">
                <div className="border-b border-slate-800 pb-5">
                  <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block mb-1">
                    GUARANTEED
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-red-500">100%</span>
                    <span className="text-lg font-bold text-slate-200">QUALITY ASSURED</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Certified technicians & genuine spare parts.
                  </p>
                </div>

                <div className="border-b border-slate-800 pb-5">
                  <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block mb-1">
                    EXCELLENCE IN SERVICE
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-red-500">15+</span>
                    <span className="text-lg font-bold text-slate-200">YEARS EXPERIENCE</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Trusted automotive care since establishment.
                  </p>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block mb-1">
                    TRUSTED LOCALLY
                  </span>
                  <div className="flex items-center gap-2">
                    <Wrench className="w-6 h-6 text-red-500" />
                    <span className="text-lg font-bold text-slate-200">FULL SERVICE GARAGE</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Engine scans, detailing, mechanical & electric repairs.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex justify-center pb-2">
            <a 
              href="#services" 
              onClick={(e) => scrollToSection(e, "services")}
              className="animate-bounce p-2 bg-white/10 rounded-full text-white hover:bg-red-600 transition cursor-pointer"
            >
              <ChevronDown className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES SECTION ---------------- */}
      <div id="services" className="relative scroll-mt-20 overflow-hidden py-24">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            className="absolute inset-0 bg-cover bg-center filter brightness-[0.25] transition-all duration-1000 ease-in-out"
            style={{ backgroundImage: `url(${serviceBgImages[currentBgIndex]})` }}
          />
          <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10">
          <Services onSelectService={handleOpenBooking} />
        </div>
      </div>

      {/* ---------------- ABOUT US SECTION ---------------- */}
      <section id="about" className="py-20 bg-slate-900 text-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-red-500 font-bold tracking-widest uppercase text-xs">
                <ShieldCheck className="w-4 h-4" /> Who We Are
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase leading-tight">
                ABOUT <span className="text-red-500">THEEKSHANA MOTORS</span>
              </h2>

              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                With over 25 years of trusted experience in the automotive industry, Theekshana Motors is your premier destination for complete motorbike care and maintenance. From basic servicing and routine tune-ups to complex engine overhauls and electronic diagnostics, our skilled mechanics handle all types of bike repair and servicing needs. Driven by modern diagnostic technology and a quarter-century commitment to quality, we ensure your bike delivers top performance, safety, and reliability on every journey.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-slate-800/60 border border-slate-700/50 rounded-lg">
                  <h3 className="font-bold text-red-400 text-sm uppercase mb-1">Advanced Diagnostics</h3>
                  <p className="text-xs text-slate-300">Complete computer engine scans & fault clearing.</p>
                </div>
                <div className="p-4 bg-slate-800/60 border border-slate-700/50 rounded-lg">
                  <h3 className="font-bold text-red-400 text-sm uppercase mb-1">Periodic Servicing</h3>
                  <p className="text-xs text-slate-300">Oil changes, filter replacements & safety checks.</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-2xl shadow-xl text-white space-y-6"
            >
              <h3 className="text-2xl font-bold uppercase tracking-tight border-b border-red-400/40 pb-3">
                Why Choose Us?
              </h3>

              <ul className="space-y-4 font-medium text-sm">
                <li className="flex items-start gap-3">
                  <span className="bg-white text-red-600 rounded-full p-1 text-xs font-black">✓</span>
                  <span>Comprehensive Vehicle Servicing & Detailing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-white text-red-600 rounded-full p-1 text-xs font-black">✓</span>
                  <span>Modern Diagnostic Equipment & Tools</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-white text-red-600 rounded-full p-1 text-xs font-black">✓</span>
                  <span>Transparent Pricing & Fast Turnaround Times</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-white text-red-600 rounded-full p-1 text-xs font-black">✓</span>
                  <span>Dedicated Customer Support & Service Guarantee</span>
                </li>
              </ul>

              <div className="pt-2">
                <button
                  onClick={() => handleOpenBooking()}
                  className="w-full text-center bg-slate-900 hover:bg-black text-white font-bold py-3 px-6 rounded-lg uppercase tracking-wider text-xs block transition shadow-md cursor-pointer"
                >
                  Contact Our Garage &gt;
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- CONTACT SECTION ---------------- */}
      <Contact />

      {/* ---------------- MODALS & DRAWERS ---------------- */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedService={selectedService}
      />

      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSuccess={handleAdminLoginSuccess}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
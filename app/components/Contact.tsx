"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, MessageSquare, ExternalLink, Calendar } from "lucide-react";
import ShopStatusBanner from "@/app/components/ShopStatusBanner";
import ShopCalendarModal from "@/app/components/ShopCalendarModal";

export default function Contact() {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const address = "17 Piliyandala Rd, Maharagama 10280";
  const phone = "077 724 8564";
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.378902888125!2d79.923485!3d6.845115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25a676b7e6b01%3A0x6b7b7b7b7b7b7b7b!2s17%20Piliyandala%20Rd%2C%20Maharagama%2010280!5e0!3m2!1sen!2slk!4v1710000000000!5m2!1sen!2slk";

  return (
    <section id="contact" className="py-20 bg-slate-950 text-white border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/10 border border-red-600/30 text-red-500 rounded-full text-xs font-bold uppercase tracking-widest">
            <Phone className="w-3.5 h-3.5" /> GET IN TOUCH
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
            VISIT OUR <span className="text-red-600">SHOP</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Reach out to us for appointments, inquiries, or visit our location in Maharagama.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Details Cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Address */}
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl flex items-start gap-4 hover:border-red-600/40 transition">
              <div className="p-3 bg-red-600/10 border border-red-600/20 text-red-500 rounded-lg shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-slate-400 mb-1">Find Us</h3>
                <p className="text-white font-semibold text-lg">{address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-red-500 font-bold mt-2 hover:underline"
                >
                  Get Directions <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Phone & WhatsApp */}
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl flex items-start gap-4 hover:border-red-600/40 transition">
              <div className="p-3 bg-red-600/10 border border-red-600/20 text-red-500 rounded-lg shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-2 w-full">
                <h3 className="text-xs font-bold tracking-wider text-slate-400">Call Us</h3>
                <p className="text-white font-extrabold text-2xl tracking-wide">{phone}</p>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex-1 text-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md text-xs uppercase tracking-wider transition"
                  >
                    Call Now
                  </a>
                  <a
                    href={`https://wa.me/94${phone.replace(/^0/, '').replace(/\s+/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-md text-xs uppercase tracking-wider transition inline-flex items-center justify-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours with View Calendar Button */}
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl flex items-start gap-4 hover:border-red-600/40 transition">
              <div className="p-3 bg-red-600/10 border border-red-600/20 text-red-500 rounded-lg shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-bold tracking-wider text-slate-400">Working Hours</h3>
                  {/* Live Status Badge */}
                  <ShopStatusBanner variant="badgeOnly" />
                </div>
                
                <div className="space-y-0.5">
                  <p className="text-white font-semibold text-sm">Tue - Sun: <span className="text-red-500">8:30 AM - 7:00 PM</span></p>
                  <p className="text-slate-400 text-xs">Monday: <span className="text-slate-500 font-semibold">Closed</span></p>
                </div>

                {/* View Calendar Button */}
                <div className="pt-1">
                  <button
                    onClick={() => setIsCalendarOpen(true)}
                    className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 py-2 px-3 rounded-lg text-xs font-semibold transition group shadow-sm"
                  >
                    <Calendar className="w-3.5 h-3.5 text-red-500 group-hover:scale-110 transition-transform" />
                    View Calendar & Upcoming Events
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Map Embed */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 p-2 rounded-xl overflow-hidden min-h-[350px]">
            <iframe
              title="Theekshana Motors Location"
              src={mapEmbedUrl}
              className="w-full h-full min-h-[380px] rounded-lg border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>

      {/* Calendar & Upcoming Events Modal */}
      <ShopCalendarModal 
        isOpen={isCalendarOpen} 
        onClose={() => setIsCalendarOpen(false)} 
      />
    </section>
  );
}
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Wrench, Settings, Sparkles, FileText, Cog } from "lucide-react";

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const services = [
    {
      icon: <Wrench className="w-10 h-10 text-red-500" />,
      title: "Mechanical & Electrical Repairs",
      description: "Complete engine overhauls, wiring, suspension, and precision electrical troubleshooting for all vehicles.",
      link: null
    },
    {
      icon: <Settings className="w-10 h-10 text-red-500" />,
      title: "Periodic Maintenance & Oil Change",
      description: "Scheduled tune-ups, filter replacements, fluid checks, and premium oil changes to ensure long-term performance.",
      link: null
    },
    {
      icon: <Sparkles className="w-10 h-10 text-red-500" />,
      title: "Full Detailing & Wash",
      description: "High-pressure exterior foam washing, deep interior cleaning, paint polishing, and protective ceramic coatings.",
      link: null
    },
    {
      icon: <FileText className="w-10 h-10 text-red-500" />,
      title: "Accident Bike Quotations",
      description: "Detailed insurance claim estimations and itemized restoration quotes for accident-damaged motorcycles.",
      link: null
    },
    {
      icon: <Cog className="w-10 h-10 text-red-500" />,
      title: "Genuine Spare Parts",
      description: "Supply and installation of 100% authentic replacement components, performance parts, and accessories.",
      link: "/spare-parts"
    }
  ];

  return (
    <section id="services" className="py-24 bg-transparent border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-red-600/20 border border-red-600/40 text-red-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            WHAT WE DO
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-lg">
            OUR PROFESSIONAL <span className="text-red-600">SERVICES</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg drop-shadow">
            From routine maintenance to complete accident repair valuations, we deliver top-tier automotive care with guaranteed precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const CardContent = (
              <motion.div
                whileHover={{ y: -5 }}
                onClick={() => !service.link && onSelectService?.(service.title)}
                className="bg-slate-900/80 backdrop-blur-md border border-slate-700/60 p-8 rounded-xl hover:border-red-600/70 transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full shadow-xl"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-red-950/60 border border-red-900/60 rounded-lg w-fit group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors flex items-center justify-between">
                    {service.title}
                    {service.link && (
                      <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                        Store
                      </span>
                    )}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center text-xs font-bold text-red-500 uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                  <span>{service.link ? "View Store Catalog" : "Book Service"}</span> &gt;
                </div>
              </motion.div>
            );

            return service.link ? (
              <Link key={index} href={service.link} className="block h-full">
                {CardContent}
              </Link>
            ) : (
              <React.Fragment key={index}>
                {CardContent}
              </React.Fragment>
            );
          })}
        </div>

      </div>
    </section>
  );
}
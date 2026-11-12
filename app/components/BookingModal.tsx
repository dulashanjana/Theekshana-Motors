"use client";

import React, { useState } from "react";
import { X, Calendar, Clock, Bike, User, Phone, Mail, FileText, Wrench } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: string;
}

export default function BookingModal({ isOpen, onClose, selectedService }: BookingModalProps) {
  const [formData, setFormData] = useState(() => ({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    vehicleNumber: "",
    bikeBrand: "Bajaj",
    service: selectedService || "Mechanical & Electrical Repairs",
    date: "",
    time: "09:00",
  }));
  const [previousSelectedService, setPreviousSelectedService] =
    useState(selectedService);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (selectedService !== previousSelectedService) {
    setPreviousSelectedService(selectedService);
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 2000);
      } else {
        alert("Something went wrong. Please try again!");
      }
    } catch (err) {
      console.error("Error submitting appointment:", err);
      alert("Network error. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 md:p-8 text-white my-8">
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 p-2 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-white">Appointment Booked!</h3>
            <p className="text-slate-300 text-sm">We will contact you shortly to confirm your slot.</p>
          </div>
        ) : (
          <div>
            <div className="mb-6 border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                BOOK AN <span className="text-red-500">APPOINTMENT</span>
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                Fill in your bike details and select your preferred date & time slot.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Select Service */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Select Service *
                </label>
                <div className="relative">
                  <Wrench className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 appearance-none cursor-pointer font-semibold"
                  >
                    <option value="Mechanical & Electrical Repairs">Mechanical & Electrical Repairs</option>
                    <option value="Periodic Maintenance & Oil Change">Periodic Maintenance & Oil Change</option>
                    <option value="Full Detailing & Wash">Full Detailing & Wash</option>
                    <option value="Accident Bike Quotations">Accident Bike Quotations</option>
                  </select>
                </div>
              </div>

              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    First Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Last Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              </div>

              {/* Mobile & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      required
                      placeholder="07X XXXXXXX"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              </div>

              {/* Bike Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Bike Number *
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="WP BIZ-1234"
                      value={formData.vehicleNumber}
                      onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Bike Brand / Make *
                  </label>
                  <div className="relative">
                    <Bike className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <select
                      value={formData.bikeBrand}
                      onChange={(e) => setFormData({ ...formData, bikeBrand: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 appearance-none cursor-pointer"
                    >
                      <option value="Bajaj">Bajaj</option>
                      <option value="Yamaha">Yamaha</option>
                      <option value="TVS">TVS</option>
                      <option value="Honda">Honda</option>
                      <option value="Hero Honda">Hero Honda / Hero</option>
                      <option value="Demak">Demak</option>
                      <option value="Mahindra">Mahindra</option>
                      <option value="Suzuki">Suzuki</option>
                      <option value="Kawasaki">Kawasaki</option>
                      <option value="Yadea">Yadea (Electric)</option>
                      <option value="KTM">KTM</option>
                      <option value="Royal Enfield">Royal Enfield</option>
                      <option value="Other">Other Brand</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Date & Time Picker */}
              <div className="pt-2 border-t border-slate-800">
                <label className="block text-xs font-bold uppercase text-slate-300 mb-2">
                  What date and time work best for you? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 flex items-center gap-1 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-red-500" /> Appointment Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1 flex items-center gap-1 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-red-500" /> Preferred Time Slot
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500 cursor-pointer"
                    >
                      <option value="08:30">08:30 AM</option>
                      <option value="09:30">09:30 AM</option>
                      <option value="10:30">10:30 AM</option>
                      <option value="11:30">11:30 AM</option>
                      <option value="01:30">01:30 PM</option>
                      <option value="02:30">02:30 PM</option>
                      <option value="03:30">03:30 PM</option>
                      <option value="04:30">04:30 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-lg uppercase tracking-wider text-sm shadow-lg transition cursor-pointer disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Confirm Appointment >"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
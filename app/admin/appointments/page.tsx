"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Calendar,
  Wrench,
  Package,
  Users,
  UserCheck,
  BarChart3,
  Settings,
  Search,
  Car,
  Clock,
  Phone,
  Mail,
  Store,
} from "lucide-react";

interface Appointment {
  id: string;
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  vehicleNumber: string;
  bikeBrand: string;
  service: string;
  date: string;
  time: string;
  status: string;
  createdAt: string;
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadAppointments = async () => {
      try {
        const res = await fetch("/api/appointments");
        if (res.ok) {
          const data: Appointment[] = await res.json();
          if (active) setAppointments(data);
        }
      } catch (err) {
        console.error("Error fetching appointments:", err);
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadAppointments();

    return () => {
      active = false;
    };
  }, []);

  // Filter Appointments by Search Term
  const filteredAppointments = appointments.filter((app) => {
    const term = searchTerm.toLowerCase();
    return (
      app.firstName?.toLowerCase().includes(term) ||
      app.lastName?.toLowerCase().includes(term) ||
      app.vehicleNumber?.toLowerCase().includes(term) ||
      app.mobile?.includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 flex font-sans antialiased">
      {/* ---------------- SIDEBAR ---------------- */}
      <aside className="w-64 bg-[#161b22] border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Header */}
          <div className="h-20 flex items-center px-6 border-b border-slate-800/80">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-2 bg-red-600 rounded-lg text-white">
                <Car className="w-5 h-5" />
              </div>
              <span className="font-black text-lg tracking-tight">
                THEEKSHANA<span className="text-red-500">{"//"}</span>
              </span>
            </Link>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5 text-sm font-semibold text-slate-400">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>

            <Link
              href="/admin/appointments"
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-800/80 text-white border border-slate-700/50 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-red-500" />
                Appointments
              </div>
              {appointments.length > 0 && (
                <span className="bg-red-600/20 text-red-400 text-xs px-2 py-0.5 rounded-full font-bold">
                  {appointments.length}
                </span>
              )}
            </Link>

            <Link
              href="/admin/shop-status"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition text-amber-400/90 hover:text-amber-300"
            >
              <Store className="w-4 h-4 text-amber-500" />
              Shop Status
            </Link>

            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition">
              <Wrench className="w-4 h-4" /> Service Center
            </a>

            <Link
              href="/admin/spare-parts"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition"
            >
              <Package className="w-4 h-4" /> Inventory
            </Link>

            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition">
              <Users className="w-4 h-4" /> Customers
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition">
              <UserCheck className="w-4 h-4" /> Staff
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition">
              <BarChart3 className="w-4 h-4" /> Reports
            </a>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/80">
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800/50 hover:text-white transition text-sm font-semibold">
            <Settings className="w-4 h-4" /> Settings
          </a>
        </div>
      </aside>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-[#161b22] border-b border-slate-800 px-8 flex items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by Name, Vehicle No, Phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0d1117] border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500/50 transition"
            />
          </div>

          <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-red-500">
              TM
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-bold text-slate-200 leading-none">Theekshana R.</p>
              <p className="text-[10px] text-slate-400 font-medium mt-1">Manager</p>
            </div>
          </div>
        </header>

        {/* APPOINTMENTS TABLE / CARDS */}
        <div className="p-8 space-y-6 overflow-y-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">Appointments Management</h1>
              <p className="text-xs text-slate-400 mt-1">Manage and track customer bookings in real-time</p>
            </div>
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-lg text-xs font-semibold border border-slate-700">
              Total: {filteredAppointments.length}
            </span>
          </div>

          <div className="bg-[#161b22] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#0d1117] border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Vehicle Details</th>
                    <th className="px-6 py-4">Service Required</th>
                    <th className="px-6 py-4">Date & Time</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-slate-500">
                        Loading appointments...
                      </td>
                    </tr>
                  ) : filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-slate-500">
                        No appointments found.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-800/30 transition">
                        <td className="px-6 py-4">
                          <div className="font-bold text-white text-sm">
                            {app.firstName} {app.lastName}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-red-400">{app.vehicleNumber}</div>
                          <div className="text-[10px] text-slate-400">{app.bikeBrand}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-md font-medium text-slate-200">
                            {app.service}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono">
                          <div className="text-white font-semibold">{app.date}</div>
                          <div className="text-[10px] text-slate-400">{app.time}</div>
                        </td>
                        <td className="px-6 py-4 space-y-0.5">
                          <div className="flex items-center gap-1.5 text-slate-300">
                            <Phone className="w-3 h-3 text-red-500" />
                            {app.mobile}
                          </div>
                          {app.email && (
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                              <Mail className="w-3 h-3" />
                              {app.email}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 w-fit">
                            <Clock className="w-3 h-3" />
                            Confirmed
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
"use client";

import React, { useEffect, useState, useRef } from "react";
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
  Bell,
  ChevronDown,
  MoreHorizontal,
  DollarSign,
  Car,
  Clock,
  CheckCircle2,
  TrendingUp,
  Phone,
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

export default function DashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const appointmentsRef = useRef<Appointment[]>([]);

  // Keep ref synchronized with state to avoid infinite dependencies
  useEffect(() => {
    appointmentsRef.current = appointments;
  }, [appointments]);

  // Fetch Appointments from Backend
  const fetchAppointments = async () => {
    try {
      const res = await fetch("/api/appointments");
      if (res.ok) {
        const data: Appointment[] = await res.json();
        const currentLength = appointmentsRef.current.length;

        // Detect new appointments for notification count
        if (currentLength > 0 && data.length > currentLength) {
          setUnreadCount((prev) => prev + (data.length - currentLength));
        }
        setAppointments(data);
      }
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();
    // Poll DB every 10 seconds for real-time updates
    const interval = setInterval(() => {
      fetchAppointments();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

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

          {/* Navigation Items - Consistent across all admin pages */}
          <nav className="p-4 space-y-1.5 text-sm font-semibold text-slate-400">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/80 text-white border border-slate-700/50 shadow-sm"
            >
              <LayoutDashboard className="w-4 h-4 text-red-500" />
              Dashboard
            </Link>

            <Link
              href="/admin/appointments"
              className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4" />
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

      {/* ---------------- MAIN CONTENT AREA ---------------- */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-20 bg-[#161b22] border-b border-slate-800 px-8 flex items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search (Bike No, Customer, Phone)..."
              className="w-full bg-[#0d1117] border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500/50 transition"
            />
          </div>

          <div className="flex items-center gap-5">
            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setUnreadCount(0);
                }}
                className="relative p-2 bg-[#0d1117] border border-slate-800 rounded-xl text-slate-400 hover:text-white transition"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popup Menu */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-[#161b22] border border-slate-800 rounded-xl shadow-2xl p-4 z-50 space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">New Appointments</h4>
                    <span className="text-[10px] text-slate-500">{appointments.length} Total</span>
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {appointments.slice(0, 5).map((app) => (
                      <div key={app.id} className="p-2 bg-[#0d1117] border border-slate-800 rounded-lg text-xs">
                        <p className="font-bold text-white">{app.firstName} {app.lastName} - <span className="text-red-400">{app.vehicleNumber}</span></p>
                        <p className="text-[10px] text-slate-400">{app.service}</p>
                        <p className="text-[9px] text-slate-500 mt-1">{app.date} @ {app.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center font-bold text-xs text-red-500">
                TM
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-slate-200 leading-none">Theekshana R.</p>
                <p className="text-[10px] text-slate-400 font-medium mt-1">Manager</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </div>
          </div>
        </header>

        {/* Dashboard Main Grid Area */}
        <div className="p-8 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard</h1>
          </div>

          {/* ---------------- TOP METRIC CARDS ---------------- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#161b22] border border-slate-800 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">Total Active Repairs</p>
                <p className="text-3xl font-black text-white mt-2">14</p>
              </div>
              <div className="p-3 bg-red-600/10 text-red-500 rounded-xl border border-red-600/20">
                <Wrench className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-[#161b22] border border-slate-800 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">Monthly Revenue</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <p className="text-2xl font-black text-white">LKR 980K</p>
                  <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +12%
                  </span>
                </div>
              </div>
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>

            <Link 
              href="/admin/appointments"
              className="bg-[#161b22] border border-slate-800 hover:border-slate-700 transition p-5 rounded-2xl flex items-center justify-between group cursor-pointer"
            >
              <div>
                <p className="text-xs font-semibold text-slate-400 group-hover:text-slate-200 transition">New Appointments</p>
                <p className="text-3xl font-black text-white mt-2">{appointments.length}</p>
              </div>
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20 group-hover:bg-blue-500/20 transition">
                <Calendar className="w-5 h-5" />
              </div>
            </Link>

            <div className="bg-[#161b22] border border-slate-800 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">Pending Orders</p>
                <p className="text-3xl font-black text-white mt-2">8</p>
              </div>
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                <Clock className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* ---------------- MIDDLE SECTION ---------------- */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-[#161b22] border border-slate-800 p-6 rounded-2xl space-y-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">MONTHLY REVENUE</h3>
                <div className="flex items-center gap-1 bg-[#0d1117] p-1 border border-slate-800 rounded-lg text-xs">
                  <button className="px-3 py-1 bg-red-600 text-white font-bold rounded-md">Jan</button>
                  <button className="px-3 py-1 text-slate-400 hover:text-white">May</button>
                </div>
              </div>

              <div className="relative h-48 w-full flex items-end justify-between pt-8 pb-2">
                <svg className="absolute inset-0 w-full h-full text-red-500/20" preserveAspectRatio="none" viewBox="0 0 500 150">
                  <path d="M 0,110 Q 100,90 200,60 T 400,65 T 500,20 L 500,150 L 0,150 Z" fill="currentColor" />
                  <path d="M 0,110 Q 100,90 200,60 T 400,65 T 500,20" fill="none" stroke="#ef4444" strokeWidth="3" />
                </svg>
                <span className="text-[11px] font-semibold text-slate-500 z-10">Jan</span>
                <span className="text-[11px] font-semibold text-slate-500 z-10">Feb</span>
                <span className="text-[11px] font-semibold text-slate-500 z-10">Mar</span>
                <span className="text-[11px] font-semibold text-slate-500 z-10">Apr</span>
                <span className="text-[11px] font-semibold text-slate-500 z-10">May</span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#161b22] border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">REALTIME APPOINTMENTS</h3>
                <Link href="/admin/appointments" className="text-xs font-semibold text-red-500 hover:underline">
                  View All →
                </Link>
              </div>

              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {appointments.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">No appointments yet.</p>
                ) : (
                  appointments.map((app) => (
                    <div key={app.id} className="bg-[#0d1117] border border-slate-800 p-3 rounded-xl flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">{app.bikeBrand} - {app.vehicleNumber} ({app.time})</p>
                        <p className="text-[10px] text-slate-400">{app.service}</p>
                      </div>
                      <span className="px-2 py-1 bg-red-600/10 text-red-500 border border-red-600/30 rounded text-[10px] font-bold">
                        {app.date}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* ---------------- BOTTOM SECTION ---------------- */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-[#161b22] border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">ACTIVE VEHICLE REPAIR STATUS</h3>
                <button className="text-slate-500 hover:text-white">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#0d1117] border border-slate-800 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-bold text-white">1. Engine Scan</p>
                      <p className="text-[11px] text-slate-400">Toyota Corolla</p>
                      <p className="text-[10px] text-slate-500">#RS204</p>
                    </div>
                    <div className="p-2 bg-red-600/10 text-red-500 rounded-lg">
                      <Wrench className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full w-[40%]"></div>
                  </div>
                  <p className="text-[10px] font-semibold text-slate-400">Tech: Kamal P.</p>
                </div>

                <div className="bg-[#0d1117] border border-slate-800 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-bold text-white">2. Detailing</p>
                      <p className="text-[11px] text-slate-400">Honda Vezel</p>
                      <p className="text-[10px] text-slate-500">#RS205</p>
                    </div>
                    <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
                      <Car className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full w-[70%]"></div>
                  </div>
                  <p className="text-[10px] font-semibold text-slate-400">Tech: Nimal S.</p>
                </div>

                <div className="bg-[#0d1117] border border-slate-800 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-bold text-white">3. Oil Change</p>
                      <p className="text-[11px] text-slate-400">Suzuki Swift</p>
                      <p className="text-[10px] text-emerald-400 font-bold">100% DONE</p>
                    </div>
                    <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-full"></div>
                  </div>
                  <p className="text-[10px] font-semibold text-slate-400">Tech: Sunith K.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#161b22] border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">RECENT CUSTOMER QUEUE</h3>
                <span className="text-xs font-bold text-red-500">Live</span>
              </div>

              <div className="space-y-3 max-h-60 overflow-y-auto">
                {appointments.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">No recent customers.</p>
                ) : (
                  appointments.map((app) => (
                    <div key={app.id} className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/60">
                      <div>
                        <p className="font-bold text-white">{app.firstName} {app.lastName}</p>
                        <p className="text-[10px] text-slate-400">{app.bikeBrand} ({app.vehicleNumber})</p>
                        <p className="text-[9px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <Phone className="w-2.5 h-2.5 text-red-500" /> {app.mobile}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded">
                        {app.time}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
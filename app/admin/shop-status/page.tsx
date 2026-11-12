"use client";

import React from "react";
import Link from "next/link";
import AdminStatusControl from "@/app/components/AdminStatusControl";
import { 
  Car, 
  LayoutDashboard, 
  Calendar, 
  Wrench, 
  Package, 
  Users, 
  UserCheck, 
  BarChart3, 
  Settings, 
  Store 
} from "lucide-react";

export default function AdminShopStatusPage() {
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
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800/50 hover:text-white transition"
            >
              <Calendar className="w-4 h-4" />
              Appointments
            </Link>

            <Link
              href="/admin/shop-status"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/80 text-white border border-slate-700/50 shadow-sm text-amber-400/90"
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
      <main className="flex-1 p-8 space-y-6">
        <h1 className="text-2xl font-bold text-white">Shop Status Management</h1>
        <p className="text-xs text-slate-400">Manage real-time garage status, special announcements, and daily schedule overrides.</p>
        
        <div className="max-w-3xl">
          <AdminStatusControl />
        </div>
      </main>
    </div>
  );
}
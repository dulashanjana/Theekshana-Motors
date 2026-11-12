"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Clock, AlertTriangle, CheckCircle, Save, Loader2, Calendar } from "lucide-react";

export default function AdminStatusControl() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isOverride, setIsOverride] = useState(false);
  const [overrideStatus, setOverrideStatus] = useState<"OPEN" | "CLOSED" | "SPECIAL_EVENT">("OPEN");
  const [specialMessage, setSpecialMessage] = useState("");
  const [upcomingEvent, setUpcomingEvent] = useState("");
  const [eventDate, setEventDate] = useState("");

  useEffect(() => {
    let active = true;

    const loadStatus = async () => {
      const { data, error } = await supabase
        .from("shop_status")
        .select("*")
        .eq("id", 1)
        .single();

      if (!active) return;

      if (data && !error) {
        setIsOverride(data.is_override);
        setOverrideStatus(data.override_status);
        setSpecialMessage(data.special_message || "");
        setUpcomingEvent(data.upcoming_event || "");
        setEventDate(data.event_date || "");
      }
      setLoading(false);
    };

    void loadStatus();

    return () => {
      active = false;
    };
  }, []);

  // Status Save කිරීම
  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("shop_status")
      .upsert({
        id: 1,
        is_override: isOverride,
        override_status: overrideStatus,
        special_message: specialMessage,
        upcoming_event: upcomingEvent,
        event_date: eventDate,
        updated_at: new Date().toISOString(),
      });

    if (error) {
      alert("Error updating status: " + error.message);
    } else {
      alert("Shop status updated successfully!");
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 flex items-center gap-2">
        <Loader2 className="animate-spin w-5 h-5 text-red-600" /> Loading Status Settings...
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl text-white space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
            <Clock className="text-red-600 w-6 h-6" /> Daily Shop Status & Announcements
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Standard Hours: Tuesday - Sunday (8:30 AM - 7:00 PM) | Closed on Mondays
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Toggle Override */}
        <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div>
            <label className="font-bold text-sm block">Manual Override / Special Status</label>
            <span className="text-xs text-slate-400">
              Enable this to override the standard weekly schedule for holidays or events.
            </span>
          </div>
          <input
            type="checkbox"
            checked={isOverride}
            onChange={(e) => setIsOverride(e.target.checked)}
            className="w-5 h-5 accent-red-600 cursor-pointer"
          />
        </div>

        {/* Override Options */}
        {isOverride && (
          <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <div>
              <label className="text-xs font-bold uppercase text-slate-400 block mb-2">
                Override Status Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setOverrideStatus("OPEN")}
                  className={`p-3 rounded-lg text-xs font-bold uppercase border transition ${
                    overrideStatus === "OPEN"
                      ? "bg-emerald-950 border-emerald-500 text-emerald-400"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  <CheckCircle className="w-4 h-4 inline mr-1" /> Open (Special)
                </button>
                <button
                  type="button"
                  onClick={() => setOverrideStatus("CLOSED")}
                  className={`p-3 rounded-lg text-xs font-bold uppercase border transition ${
                    overrideStatus === "CLOSED"
                      ? "bg-red-950 border-red-500 text-red-400"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 inline mr-1" /> Urgent Closed
                </button>
                <button
                  type="button"
                  onClick={() => setOverrideStatus("SPECIAL_EVENT")}
                  className={`p-3 rounded-lg text-xs font-bold uppercase border transition ${
                    overrideStatus === "SPECIAL_EVENT"
                      ? "bg-amber-950 border-amber-500 text-amber-400"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  <Clock className="w-4 h-4 inline mr-1" /> Special Event
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                Announcement Message (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Closed today for Sinhala & Tamil New Year / Special Discount Event!"
                value={specialMessage}
                onChange={(e) => setSpecialMessage(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
              />
            </div>
          </div>
        )}

        {/* Upcoming Event & Date Section */}
        <div className="space-y-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Calendar className="w-4 h-4 text-red-500" />
            <span>Upcoming Calendar Event</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                Event Title / Description
              </label>
              <input
                type="text"
                placeholder="e.g. Annual Staff Trip / Special Service Camp"
                value={upcomingEvent}
                onChange={(e) => setUpcomingEvent(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-slate-400 block mb-1">
                Event Date
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg uppercase tracking-wider text-xs flex items-center gap-2 transition cursor-pointer disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Status Settings
        </button>
      </div>
    </div>
  );
}
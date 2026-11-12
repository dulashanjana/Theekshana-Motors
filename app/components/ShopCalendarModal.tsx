"use client";

import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { X, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

interface ShopCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShopCalendarModal({ isOpen, onClose }: ShopCalendarModalProps) {
  const [eventData, setEventData] = useState<{
    upcoming_event: string;
    event_date: string;
    special_message: string;
    override_status: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  // Calendar state
  const [currentDate, setCurrentDate] = useState(new Date());

  const fetchEventDetails = useCallback(async () => {
    return supabase
      .from("shop_status")
      .select("upcoming_event, event_date, special_message, override_status")
      .eq("id", 1)
      .single();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    let active = true;

    const loadEventDetails = async () => {
      const { data, error } = await fetchEventDetails();
      if (!active) return;

      if (data && !error) {
        setEventData(data);
        if (data.event_date) {
          // Set calendar view to the event month if available (Avoiding UTC offset issues)
          const parts = data.event_date.split("-");
          if (parts.length === 3) {
            const year = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const day = parseInt(parts[2], 10);
            setCurrentDate(new Date(year, month, day));
          }
        }
      }
      setLoading(false);
    };

    void loadEventDetails();

    return () => {
      active = false;
    };
  }, [isOpen, fetchEventDetails]);

  const handleClose = () => {
    setLoading(true);
    onClose();
  };

  if (!isOpen) return null;

  // Calendar helper functions
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Check if a specific date matches the event_date from database
  const isEventDate = (day: number) => {
    if (!eventData?.event_date) return false;
    const parts = eventData.event_date.split("-");
    if (parts.length !== 3) return false;

    const evYear = parseInt(parts[0], 10);
    const evMonth = parseInt(parts[1], 10) - 1;
    const evDay = parseInt(parts[2], 10);

    return evYear === year && evMonth === month && evDay === day;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-6 text-white shadow-2xl relative space-y-6">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-600/10 border border-red-600/20 text-red-500 rounded-lg">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black uppercase tracking-tight">Shop Schedule</h3>
          </div>
          <button
            onClick={handleClose}
            className="text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 p-2 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean White Calendar Container */}
        <div className="bg-white text-slate-900 rounded-xl p-4 shadow-inner space-y-4">
          
          {/* Month & Year Header with Navigation */}
          <div className="flex items-center justify-between px-1">
            <h4 className="font-bold text-sm text-slate-800">
              {monthNames[month]} {year}
            </h4>
            <div className="flex items-center gap-1">
              <button 
                onClick={prevMonth}
                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={nextMonth}
                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 text-center text-[11px] font-bold text-slate-400">
            <span>Su</span>
            <span>Mo</span>
            <span>Tu</span>
            <span>We</span>
            <span>Th</span>
            <span>Fr</span>
            <span>Sa</span>
          </div>

          {/* Calendar Grid Days */}
          <div className="grid grid-cols-7 gap-y-1 text-center text-xs font-medium">
            {/* Blank slots for previous month padding */}
            {Array.from({ length: firstDayOfMonth }).map((_, index) => (
              <div key={`empty-${index}`} />
            ))}

            {/* Days of the current month */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const hasEvent = isEventDate(day);

              return (
                <div
                  key={day}
                  className={`py-1.5 flex flex-col items-center justify-center relative transition ${
                    hasEvent
                      ? "bg-slate-300 text-slate-900 font-extrabold rounded-lg shadow-sm border border-slate-400"
                      : "hover:bg-slate-100 rounded-lg text-slate-700"
                  }`}
                  title={hasEvent ? eventData?.upcoming_event || "Closed Date" : ""}
                >
                  <span>{day}</span>
                  {hasEvent && (
                    <span className="absolute bottom-0.5 w-1 h-1 bg-red-600 rounded-full" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Event Notice Box */}
        {!loading && eventData?.upcoming_event && eventData?.event_date && (
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-slate-400 font-bold uppercase tracking-wider block">Scheduled Event:</span>
            <p className="text-white font-semibold">{eventData.upcoming_event}</p>
            <p className="text-red-400 text-[11px]">Date: {eventData.event_date}</p>
          </div>
        )}

        {/* Modal Footer / Close Button */}
        <button
          onClick={handleClose}
          className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition"
        >
          Close
        </button>

      </div>
    </div>
  );
}
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Clock, AlertTriangle, CheckCircle, Bell } from "lucide-react";

interface ShopStatusBannerProps {
  variant?: "full" | "badgeOnly";
}

interface ShopStatusData {
  is_override?: boolean | null;
  override_status?: string | null;
  special_message?: string | null;
}

export default function ShopStatusBanner({ variant = "full" }: ShopStatusBannerProps) {
  const [status, setStatus] = useState<{
    isOpen: boolean;
    badgeText: string;
    message: string;
    type: "OPEN" | "CLOSED" | "SPECIAL";
  }>({
    isOpen: false,
    badgeText: "Checking status...",
    message: "",
    type: "CLOSED",
  });

  const calculateStatus = useCallback((data: ShopStatusData | null) => {
    // 1. Check override status from database
    if (data?.is_override) {
      if (data.override_status === "CLOSED") {
        return {
          isOpen: false,
          badgeText: "Closed Today",
          message: data.special_message || "The garage is closed today due to special circumstances.",
          type: "CLOSED" as const,
        };
      }
      if (data.override_status === "SPECIAL_EVENT") {
        return {
          isOpen: true,
          badgeText: "Special Event",
          message: data.special_message || "Special Event ongoing today!",
          type: "SPECIAL" as const,
        };
      }
      if (data.override_status === "OPEN") {
        return {
          isOpen: true,
          badgeText: "Open Today",
          message: data.special_message || "We are open today!",
          type: "OPEN" as const,
        };
      }
    }

    // 2. Automatic Weekly Schedule Calculation (Monday Closed, Tue-Sun 8:30 AM - 7:00 PM)
    const now = new Date();
    const day = now.getDay(); // 0: Sunday, 1: Monday, 2: Tuesday, ...
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTimeInMinutes = hours * 60 + minutes;

    const openTimeInMinutes = 8 * 60 + 30; // 8:30 AM
    const closeTimeInMinutes = 19 * 60; // 7:00 PM

    if (day === 1) {
      return {
        isOpen: false,
        badgeText: "Closed (Monday)",
        message: "Regular weekly closure day. We will open tomorrow at 8:30 AM.",
        type: "CLOSED" as const,
      };
    }

    if (currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes) {
      return {
        isOpen: true,
        badgeText: "Open Now",
        message: "Tue - Sun: 8:30 AM - 7:00 PM (Monday Closed)",
        type: "OPEN" as const,
      };
    } else {
      return {
        isOpen: false,
        badgeText: "Closed Now",
        message: "Tue - Sun: 8:30 AM - 7:00 PM (Monday Closed)",
        type: "CLOSED" as const,
      };
    }
  }, []);

  useEffect(() => {
    const loadStatus = async () => {
      const { data } = await supabase.from("shop_status").select("*").eq("id", 1).single();
      setStatus(calculateStatus(data as ShopStatusData | null));
    };

    void loadStatus();

    // Setup Unique channel with safe cleanup to prevent duplicate callback errors
    const channelName = `shop_status_changes_${Math.random()}`;
    
    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "shop_status", filter: "id=eq.1" },
        (payload) => {
          setStatus(calculateStatus(payload.new as ShopStatusData));
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [calculateStatus]);

  // Render badge only when used inside Contact card
  if (variant === "badgeOnly") {
    return (
      <div className="inline-flex items-center">
        {status.type === "OPEN" && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <CheckCircle className="w-3 h-3" /> {status.badgeText}
          </span>
        )}

        {status.type === "CLOSED" && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3" /> {status.badgeText}
          </span>
        )}

        {status.type === "SPECIAL" && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-800 text-[10px] font-bold uppercase tracking-wider">
            <Bell className="w-3 h-3 animate-bounce" /> {status.badgeText}
          </span>
        )}
      </div>
    );
  }

  // Default Full Banner Rendering
  return (
    <div className="bg-slate-900 border-b border-slate-800 py-2.5 px-4 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {status.type === "OPEN" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <CheckCircle className="w-3.5 h-3.5" /> {status.badgeText}
            </span>
          )}

          {status.type === "CLOSED" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800 font-bold uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5" /> {status.badgeText}
            </span>
          )}

          {status.type === "SPECIAL" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-800 font-bold uppercase tracking-wider">
              <Bell className="w-3.5 h-3.5 animate-bounce" /> {status.badgeText}
            </span>
          )}

          <span className="text-slate-300 font-medium">{status.message}</span>
        </div>

        <div className="text-slate-400 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-red-500" />
          <span>Opening Hours: Tue - Sun (8:30 AM - 7:00 PM)</span>
        </div>
      </div>
    </div>
  );
}
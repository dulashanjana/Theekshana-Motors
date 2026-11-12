import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// 1. Get all appointments (Admin Dashboard)
export async function GET() {
  try {
    const { data, error } = await supabase
      .from("Appointment")
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) throw error;

    return NextResponse.json(data, { status: 200 });
  } catch (error: unknown) {
    console.error("Fetch Error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch appointments",
      },
      { status: 500 }
    );
  }
}

// 2. Create new appointment (User Booking)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      firstName,
      lastName,
      mobile,
      email,
      vehicleNumber,
      bikeBrand,
      service,
      date,
      time,
    } = body;

    const { data, error } = await supabase
      .from("Appointment")
      .insert([
        {
          firstName,
          lastName,
          mobile,
          email,
          vehicleNumber,
          bikeBrand,
          service,
          date,
          time,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error: unknown) {
    console.error("Create Error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create appointment",
      },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";
import pool from "@/lib/db";

// 1. Get all appointments (Admin Dashboard)
export async function GET() {
  try {
    const result = await pool.query(
      'SELECT * FROM "Appointment" ORDER BY "createdAt" DESC'
    );
    return NextResponse.json(result.rows, { status: 200 });
  } catch (error) {
    console.error("Fetch Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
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

    const query = `
      INSERT INTO "Appointment" 
      ("firstName", "lastName", "mobile", "email", "vehicleNumber", "bikeBrand", "service", "date", "time")
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *;
    `;

    const values = [
      firstName,
      lastName,
      mobile,
      email,
      vehicleNumber,
      bikeBrand,
      service,
      date,
      time,
    ];

    const result = await pool.query(query, values);
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error("Create Error:", error);
    return NextResponse.json(
      { error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}
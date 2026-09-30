import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get('brand');
    const model = searchParams.get('model');
    const search = searchParams.get('search');

    let queryText = 'SELECT * FROM spare_parts WHERE 1=1';
    const values: any[] = [];

    if (brand) {
      values.push(brand);
      queryText += ` AND brand = $${values.length}`;
    }

    if (model) {
      values.push(model);
      queryText += ` AND model = $${values.length}`;
    }

    if (search) {
      values.push(`%${search}%`);
      queryText += ` AND (name ILIKE $${values.length} OR category ILIKE $${values.length})`;
    }

    queryText += ' ORDER BY created_at DESC';

    const result = await pool.query(queryText, values);
    return NextResponse.json(result.rows, { status: 200 });
  } catch (error) {
    console.error('Fetch Spare Parts Error:', error);
    return NextResponse.json({ error: 'Failed to fetch spare parts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, brand, model, category, price, stock, image_url } = body;

    const queryText = `
      INSERT INTO spare_parts (name, brand, model, category, price, stock, image_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;
    const values = [name, brand, model, category, price, stock, image_url || null];

    const result = await pool.query(queryText, values);
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Create Spare Part Error:', error);
    return NextResponse.json({ error: 'Failed to create spare part' }, { status: 500 });
  }
}
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get('brand');
    const model = searchParams.get('model');
    const search = searchParams.get('search');

    let query = supabase.from('spare_parts').select('*');

    if (brand) {
      query = query.eq('brand', brand);
    }

    if (model) {
      query = query.eq('model', model);
    }

    if (search) {
      // Supabase .or() භාවිතයෙන් name හෝ category එකේ search term එක අඩංගු දැයි පරීක්ෂා කරයි
      query = query.or(`name.ilike.%${search}%,category.ilike.%${search}%`);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error('Fetch Spare Parts Error:', error);
    return NextResponse.json({ error: 'Failed to fetch spare parts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, brand, model, category, price, stock, image_url } = body;

    const { data, error } = await supabase
      .from('spare_parts')
      .insert([
        {
          name,
          brand,
          model,
          category,
          price,
          stock,
          image_url: image_url || null,
        },
      ])
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Create Spare Part Error:', error);
    return NextResponse.json({ error: 'Failed to create spare part' }, { status: 500 });
  }
}
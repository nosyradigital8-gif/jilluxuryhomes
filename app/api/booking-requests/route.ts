import { NextResponse } from 'next/server';

const requests: Array<Record<string, string>> = [];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.property || !body?.checkIn || !body?.checkOut || !body?.guests || !body?.name || !body?.contact) {
    return NextResponse.json({ error: 'Property, dates, guests, name and contact are required.' }, { status: 400 });
  }
  if (new Date(body.checkOut) <= new Date(body.checkIn)) {
    return NextResponse.json({ error: 'Check-out must be after check-in.' }, { status: 400 });
  }
  const bookingRequest = { id: `JIL-${Date.now()}`, property: body.property, checkIn: body.checkIn, checkOut: body.checkOut, guests: String(body.guests), name: body.name, contact: body.contact, createdAt: new Date().toISOString() };
  requests.unshift(bookingRequest);
  return NextResponse.json({ ok: true, request: bookingRequest, message: 'Booking request received. The JIL team will confirm availability.' });
}

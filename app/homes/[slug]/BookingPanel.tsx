'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CalendarDays, Check, MessageCircle, Users } from 'lucide-react';
import type { Property } from '@/app/lib/properties';

export default function BookingPanel({ property }: { property: Property }) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({ checkIn: '', checkOut: '', guests: '2', name: '', contact: '' });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.checkOut <= form.checkIn) { setError('Check-out must be after check-in.'); return; }
    setError('');
    const request = { ...form, property: property.name, createdAt: new Date().toISOString() };
    const existing = JSON.parse(window.localStorage.getItem('jil-demo-booking-requests') ?? '[]');
    window.localStorage.setItem('jil-demo-booking-requests', JSON.stringify([request, ...existing]));
    const message = `Hi JIL Luxury Homes, I would like to request a booking for the ${property.name}. Check-in: ${form.checkIn}. Check-out: ${form.checkOut}. Guests: ${form.guests}. Name: ${form.name}. Contact: ${form.contact}.`;
    window.open(`https://wa.me/233556490443?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };
  if (submitted) return <div className="booking-success"><span className="success-icon"><Check size={20}/></span><h3>Request ready to send</h3><p>Your request has been saved in this demo browser and WhatsApp has opened with the details. The JIL team will confirm availability and the final rate.</p><button className="button ghost" onClick={() => setSubmitted(false)}>Make another request</button></div>;
  return <form className="booking-panel" onSubmit={submit}><div className="booking-panel-head"><div><p className="eyebrow">Direct booking</p><h2>Request this stay</h2></div><span className="booking-demo">DEMO FLOW</span></div><p className="booking-copy">Choose your dates and send a booking request directly to the JIL host. Availability and payment are confirmed personally.</p><div className="availability-note"><b>Sample availability guidance</b><span>{property.availability.join(' · ')}</span></div><div className="booking-fields"><label><CalendarDays size={14}/> Check-in<input type="date" min={today} required value={form.checkIn} onChange={(event) => update('checkIn', event.target.value)}/></label><label><CalendarDays size={14}/> Check-out<input type="date" min={form.checkIn || today} required value={form.checkOut} onChange={(event) => update('checkOut', event.target.value)}/></label><label><Users size={14}/> Guests<select value={form.guests} onChange={(event) => update('guests', event.target.value)}><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></label><label>Your name<input required placeholder="Full name" value={form.name} onChange={(event) => update('name', event.target.value)}/></label><label className="booking-full">Phone or email<input required placeholder="How can we reach you?" value={form.contact} onChange={(event) => update('contact', event.target.value)}/></label></div>{error && <p className="booking-error">{error}</p>}<button className="submit" type="submit"><MessageCircle size={16}/> Request on WhatsApp <ArrowRight size={15}/></button><small className="booking-privacy">No payment is taken here. JIL confirms availability and payment details with you directly.</small></form>;
}

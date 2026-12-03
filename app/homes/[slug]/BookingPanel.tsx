'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CalendarDays, Check, MessageCircle, Send, Users } from 'lucide-react';
import type { Property } from '@/app/lib/properties';

export default function BookingPanel({ property }: { property: Property }) {
  const [form, setForm] = useState({ checkIn: '', checkOut: '', guests: '2', name: '', contact: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{ id: string } | null>(null);
  const [sending, setSending] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const whatsappMessage = `Hi JIL Luxury Homes, I would like to enquire about the ${property.name} in ${property.location}. Rate: ${property.rate}. Availability guidance: ${property.availability.join(', ')}. My dates are ${form.checkIn || '[check-in]'} to ${form.checkOut || '[check-out]'}. Guests: ${form.guests}. Name: ${form.name || '[name]'}. Contact: ${form.contact || '[phone or email]'}.`;
  const openWhatsApp = () => window.open(`https://wa.me/233556490443?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener,noreferrer');
  const submitToBackend = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (form.checkOut <= form.checkIn) { setError('Check-out must be after check-in.'); return; }
    setSending(true);
    try {
      const response = await fetch('/api/booking-requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, property: property.name }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Unable to submit request.');
      setSubmitted({ id: result.request.id });
      window.localStorage.setItem('jil-last-booking-request', JSON.stringify(result.request));
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : 'Unable to submit request. Please try again.'); }
    finally { setSending(false); }
  };
  if (submitted) return <div className="booking-success"><span className="success-icon"><Check size={20}/></span><h3>Booking request submitted</h3><p>Your request <b>{submitted.id}</b> was sent to the demo backend. The JIL team can now confirm availability and the final rate.</p><button className="button ghost" onClick={() => setSubmitted(null)}>Submit another request</button><button className="whatsapp-button" type="button" onClick={openWhatsApp}><MessageCircle size={15}/> Continue on WhatsApp</button></div>;
  return <div className="booking-panel"><div className="booking-panel-head"><div><p className="eyebrow">Direct booking</p><h2>Request this stay</h2></div><span className="booking-demo">TWO-WAY DEMO FLOW</span></div><p className="booking-copy">Submit your booking request to the backend, or send a separate WhatsApp enquiry with this home&apos;s details already prepared.</p><div className="availability-note"><b>Sample availability guidance</b><span>{property.availability.join(' · ')}</span></div><form onSubmit={submitToBackend}><div className="booking-fields"><label><CalendarDays size={14}/> Check-in<input type="date" min={today} required value={form.checkIn} onChange={(event) => update('checkIn', event.target.value)}/></label><label><CalendarDays size={14}/> Check-out<input type="date" min={form.checkIn || today} required value={form.checkOut} onChange={(event) => update('checkOut', event.target.value)}/></label><label><Users size={14}/> Guests<select value={form.guests} onChange={(event) => update('guests', event.target.value)}><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></label><label>Your name<input required placeholder="Full name" value={form.name} onChange={(event) => update('name', event.target.value)}/></label><label className="booking-full">Phone or email<input required placeholder="How can we reach you?" value={form.contact} onChange={(event) => update('contact', event.target.value)}/></label></div>{error && <p className="booking-error">{error}</p>}<button className="submit" type="submit" disabled={sending}><Send size={15}/> {sending ? 'Submitting…' : 'Submit booking request'} <ArrowRight size={15}/></button></form><button className="whatsapp-button" type="button" onClick={openWhatsApp}><MessageCircle size={15}/> Enquire on WhatsApp <ArrowRight size={15}/></button><small className="booking-privacy">The submit button sends to the demo backend. WhatsApp is a separate enquiry path with this home&apos;s details prefilled.</small></div>;
}

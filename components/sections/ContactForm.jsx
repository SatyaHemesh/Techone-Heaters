'use client';

import { Suspense, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { siteConfig } from '../../lib/site';
import { products, categories } from '../../data/products';
import { deliverForm } from '../../lib/review-delivery';

const key = process.env.NEXT_PUBLIC_QUOTE_WEB3FORMS_ACCESS_KEY?.trim();
const input = 'block mt-2 w-full min-w-0 rounded-md bg-gray-50 dark:bg-industrial-900 border border-gray-300 dark:border-white/20 px-3 py-3 text-base font-normal focus:outline-2 focus:outline-cyan-600';
const grid = 'grid gap-5 sm:grid-cols-2';
const specs = {
  ovens: ['Chamber size (mm)', 'Batch weight (kg)'],
  furnaces: ['Chamber size (mm)', 'Holding time (minutes)'],
  heaters: ['Dimensions (mm)', 'Power (W)'],
  equipment: ['Capacity and units', 'Power (kW)'],
  sensors: ['Sensor type', 'Probe length (mm)'],
  controls: ['Connected load (kW)', 'Number of zones'],
};
const messages = {
  invalid: 'Enter your name, a valid phone number with 7 to 15 digits and your requirements.',
  limited: 'Too many requests. Please wait before trying again.',
  timeout: 'Delivery is unconfirmed. Your details are still here. Check with sales before resending.',
  network: 'Could not confirm delivery. Check your connection or contact sales.',
  draft: 'Select Send in the app to finish. If it did not open, contact sales using the details on this page.',
};

function Field({label, ...props}) {
  return <label className="min-w-0 font-semibold">{label}<input className={input} {...props} /></label>;
}

export default function ContactForm() {
  return <Suspense fallback={<p role="status">Loading quote form…</p>}><QuoteForm /></Suspense>;
}

function QuoteForm() {
  const choice = useSearchParams().get('product');
  const [selection, setId] = useState(null);
  const id = selection ?? (choice === 'other-furnace' || products.some(p => p.id === choice) ? choice : '');
  const [status, setStatus] = useState('');
  const busy = useRef(false);
  const selected = products.find(p => p.id === id);
  const category = id === 'other-furnace' ? 'furnaces' : selected?.categoryId;
  const sending = status === 'sending';

  async function submit(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].map(([k,v]) => [k,v.trim()]));
    if (data.website || !data.name || !data.message || !/^\+?[0-9 ().-]+$/.test(data.phone) ||
        !/^\d{7,15}$/.test(data.phone.replace(/\D/g, ''))) {
      setStatus('invalid');
      return;
    }
    const product = selected?.name || (id ? 'Other furnace' : 'Help me choose');
    const message = ['Quotation request — ' + product, ...Object.entries(data)
      .filter(([field,value]) => value && field !== 'website')
      .map(([field,value]) => field + ': ' + value)].join('\n');
    const channel = event.nativeEvent.submitter?.value || (key ? 'direct' : 'email');
    if (channel !== 'direct') {
      const body = encodeURIComponent(message);
      setStatus('draft');
      if (channel === 'whatsapp') {
        window.open('https://wa.me/' + siteConfig.contact.primary.replace(/\D/g, '') + '?text=' + body, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = 'mailto:' + siteConfig.contact.email + '?subject=Quotation%20request&body=' + body;
      }
      return;
    }
    busy.current = true;
    setStatus('sending');
    const result = await deliverForm(key, {
      subject: 'Techone Heaters | Quotation request', from_name: 'Techone Heaters Sales Enquiries',
      name: data.name, email: data.email, phone: data.phone, product, message,
    });
    busy.current = false;
    setStatus(result);
  }

  return (
    <section className="min-w-0 rounded-xl border border-gray-200 dark:border-white/10 border-t-4 border-t-orange-600 bg-white dark:bg-industrial-700 p-5 sm:p-8 shadow-lg text-gray-900 dark:text-white">
      <h2 className="font-montserrat text-2xl font-bold mb-4">Request a Quote</h2>
      {status === 'accepted' ? (
        <div role="status">
          <p>Thank you. Your quotation request was accepted for delivery to our sales team.</p>
          <button className="mt-4 underline" onClick={() => setStatus('')}>Request another quote</button>
        </div>
      ) : (
        <form method="post" onSubmit={submit} onChange={() => setStatus('')} aria-busy={sending}>
          <fieldset disabled={sending} className="space-y-5 min-w-0">
            <div className={grid}>
              <Field label="Full name" required name="name" autoComplete="name" maxLength={80} />
              <Field label="Company (optional)" name="company" autoComplete="organization" maxLength={100} />
              <Field label="Email" required name="email" type="email" autoComplete="email" maxLength={254} />
              <Field label="Phone" required name="phone" type="tel" autoComplete="tel" maxLength={25} />
            </div>
            <label className="block font-semibold">Product
              <select className={input} value={id} onChange={e => setId(e.target.value)}>
                <option value="">Help me choose</option>
                {categories.map(c => <optgroup key={c.id} label={c.name}>
                  {c.groups.flatMap(g => g.items.map(p => <option key={p.id} value={p.id}>{p.name}</option>))}
                  {c.id === 'furnaces' && <option value="other-furnace">Other furnace</option>}
                </optgroup>)}
              </select>
            </label>
            <Field label="Quantity" name="quantity" type="number" required min="1" step="1" defaultValue="1" />
            {category && <fieldset key={category} className="min-w-0">
              <legend className="mb-3 text-sm font-semibold text-cyan-800 dark:text-cyan-300">Technical details (optional)</legend>
              <div className={grid}>
                {category !== 'controls' && <Field label="Operating temp (°C)" name="Temperature (°C)" type="number" step="any" min="-273.15" />}
                {category !== 'sensors' && <Field label="Voltage (V)" name="Voltage (V)" type="number" min="0.01" step="any" />}
                {specs[category].map(label => <Field key={label} label={label} name={label} maxLength={80} />)}
              </div>
            </fieldset>}
            <label className="block font-semibold">Requirements
              <textarea className={input} required name="message" maxLength={1500} rows={4} placeholder="Describe your application and any special requirements." />
            </label>
            <input hidden name="website" tabIndex={-1} autoComplete="off" />
            {key && <button type="submit" value="direct" className="w-full rounded-md bg-orange-700 hover:bg-orange-800 text-white py-4 font-bold disabled:opacity-60">{sending ? 'Submitting…' : 'Submit Quote Request'}</button>}
            <p className="text-sm">{key ? 'Or open a draft and select Send in your app.' : 'Choose an app, then select Send there to complete your request.'}</p>
            <div className={grid}>
              <button type="submit" value="email" className="rounded-md bg-cyan-800 text-white font-semibold py-3">Open Email App</button>
              <button type="submit" value="whatsapp" className="rounded-md bg-green-800 text-white font-semibold py-3">Open WhatsApp</button>
            </div>
          </fieldset>
          <p role="status" className="mt-3">{status && !sending && (messages[status] || 'Unable to submit. Your details are still here. Try email or WhatsApp.')}</p>
        </form>
      )}
    </section>
  );
}

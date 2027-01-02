'use client';

import { useState, useRef } from 'react';
import { Star, Send, CircleCheck } from 'lucide-react';
import { categories } from '../../data/products';
import { siteConfig } from '../../lib/site';
import { submitReview } from '../../lib/review-delivery';

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
const input = 'mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base font-normal dark:border-white/20 dark:bg-industrial-900 focus:outline-2 focus:outline-orange-500';
const messages = {
  preview: 'Select Send in your email app to finish. If it did not open, email techoneheaters@gmail.com.',
  limited: 'Too many requests. Please wait before trying again.',
  denied: 'The review service denied this request. Please contact Techone Heaters.',
  rejected: 'The review service could not accept the form. Your entries are still here.',
  unavailable: 'The review service is unavailable. Please try again later.',
  network: 'Unable to reach Web3Forms. Check your connection and try again.',
  timeout: 'The request timed out. Delivery is unconfirmed. Your entries are still here.',
  invalid: 'Please enter your name, select a rating and write a review.',
};

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState('');
  const busy = useRef(false);
  async function handleSubmit(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const fields = {...Object.fromEntries(new FormData(form)), rating};
    busy.current = true;
    setStatus('sending');
    const result = await submitReview(fields, accessKey);
    busy.current = false;
    if (result === 'preview') {
      const subject = `Customer review | ${fields.product} | ${rating}/5`;
      const body = [
        'Dear Techone Heaters Team,',
        '',
        `Product or service: ${fields.product}`,
        `Rating: ${rating} out of 5`,
        '',
        'My feedback',
        fields.review.trim().replace(/\r?\n/g, '\r\n'),
        '',
        'Best regards,',
        fields.name.trim(),
        ...(fields.company.trim() ? [fields.company.trim()] : []),
      ].join('\r\n');
      window.location.href = 'mailto:' + siteConfig.contact.email +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }
    setStatus(result);
    if (result === 'accepted') {
      form.reset();
      setRating(0);
    }
  }

  return (
    <section id="review-form" className="scroll-mt-24 max-w-3xl mx-auto px-4 py-10 sm:py-14">
      <div className="bg-white dark:bg-industrial-700 border border-gray-200 dark:border-white/10 border-t-4 border-t-orange-600 rounded-xl p-5 sm:p-9 shadow-lg">
        <h2 className="font-montserrat mb-2 text-2xl font-bold dark:text-white">Leave a Review</h2>
        <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Help us improve by sharing your experience with Techone Heaters.</p>
        {!accessKey && (
          <p className="mb-6 text-sm text-slate-600 dark:text-slate-300">
            Your review will open in your email app. Select Send there to share it with us.
          </p>
        )}
        {status === 'accepted' ? (
          <div role="status" className="space-y-3">
            <CircleCheck className="text-green-600" />
            <p>Thank you. Your review was accepted for private delivery to Techone Heaters.</p>
            <button onClick={() => setStatus('')} className="underline">Write another review</button>
          </div>
        ) : (
          <form method="post" onSubmit={handleSubmit} onChange={() => setStatus('')} aria-busy={status === 'sending'}>
            <fieldset className="space-y-6" disabled={status === 'sending'}>
              <fieldset>
                <legend className="font-semibold">Your rating</legend>
                <div className="flex items-center flex-wrap mt-1" onMouseLeave={() => setHover(0)}>
                  {[1,2,3,4,5].map(n => (
                    <label key={n} onMouseEnter={() => setHover(n)} className="cursor-pointer">
                      <input className="peer sr-only" type="radio" name="stars" required value={n} checked={rating === n} onChange={() => setRating(n)} aria-label={n + (n === 1 ? ' star' : ' stars')} />
                      <span className="grid size-11 place-items-center rounded peer-focus-visible:outline-2 peer-focus-visible:outline-orange-500">
                        <Star size={30} aria-hidden="true" className={n <= (hover || rating) ? 'text-orange-500 fill-orange-500' : 'text-slate-400'} />
                      </span>
                    </label>
                  ))}
                  <span className="text-sm ml-2">{rating ? rating + ' / 5' : ''}</span>
                </div>
              </fieldset>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="font-semibold">Full name<input className={input} required name="name" autoComplete="name" maxLength={80} /></label>
                <label className="font-semibold">Company (optional)<input className={input} name="company" autoComplete="organization" maxLength={120} /></label>
              </div>
              <label className="block font-semibold">Product or service
                <select className={input} name="product">
                  <option>General feedback</option>
                  {categories.map(c => <optgroup key={c.id} label={c.name}>
                    {c.groups.flatMap(g => g.items).map(p => <option key={p.id}>{p.name}</option>)}
                  </optgroup>)}
                </select>
              </label>
              <label className="block font-semibold">Your review
                <textarea name="review" required maxLength={2000} rows={5} className={input} placeholder="How was the product quality, delivery or support?" />
              </label>
              <input hidden name="website" autoComplete="off" tabIndex={-1} />
              <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-md bg-orange-700 hover:bg-orange-800 text-white font-semibold py-4 disabled:opacity-60">
                {status === 'sending' ? 'Submitting…' : accessKey ? 'Submit Review' : 'Open Email App'} <Send size={18} />
              </button>
            </fieldset>
            <p role="status" className="mt-3 text-sm font-medium">{messages[status]}</p>
          </form>
        )}
      </div>
    </section>
  );
}

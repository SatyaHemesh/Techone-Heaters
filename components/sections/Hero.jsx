'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const photos = [
  ['cartridge-heater-1', 'Industrial oven with control panel', 'industrial-ovens'],
  ['muffle-furnace-1', 'Muffle furnace with open chamber', 'muffle-furnaces'],
  ['thermocouple-3', 'Inside a control panel', 'panel-boards'],
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [file, caption, product] = photos[index];
  return (
    <section aria-label="Industrial heating equipment" className="bg-white text-slate-950 dark:bg-industrial-900 dark:text-white border-b border-slate-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 md:pt-36 lg:pt-40 pb-12 lg:pb-20 grid gap-10 lg:grid-cols-2 lg:gap-14 items-center">
        <div className="hero-content">
          <p className="flex items-center gap-3 font-semibold uppercase text-xs tracking-[0.16em] text-cyan-800 dark:text-cyan-400">
            <span className="h-0.5 w-9 bg-orange-500" /> Hyderabad, India · Est. 2018
          </p>
          <h1 className="font-montserrat mt-6 font-extrabold text-[clamp(2rem,7.8vw,4.5rem)] lg:text-[clamp(2.8rem,4.6vw,4rem)] leading-[1.08] tracking-[-0.045em]">
            Industrial ovens,<br />muffle furnaces<br />
            <span className="text-orange-700 dark:text-orange-500">&amp; electric heaters</span>
          </h1>
          <p className="font-arimo max-w-lg mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Techone Heaters builds equipment for drying, curing and heat treatment. Tell us what you heat, how much you process and the temperature you need.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 mt-8 font-semibold">
            <Link className="inline-flex items-center gap-3 rounded-md px-6 py-4 bg-orange-700 text-white hover:bg-orange-800 transition-colors duration-500" href="/contact/">Request a Quote <ArrowRight size={18}/></Link>
            <Link className="inline-flex gap-2 items-center py-3 hover:underline underline-offset-4" href="/products/">View Catalogue <ArrowUpRight size={18}/></Link>
          </div>
        </div>
        <figure className="min-w-0">
          <div className="relative aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/3] overflow-hidden rounded-t-xl bg-slate-800">
            <Image key={file} src={`/images/product-gallery/${file}.jpeg`} alt={caption} fill
              loading="eager" fetchPriority={index === 0 ? 'high' : 'auto'}
              className={`object-cover ${index ? 'motion-safe:animate-[workshop-arrival_900ms_ease-out]' : ''}`} />
          </div>
          <figcaption className="flex items-center gap-3 rounded-b-xl bg-slate-900 text-white border-t-2 border-orange-500 px-4 sm:px-6 py-4">
            <div aria-live="polite" className="flex-1">
              <p className="text-xs tracking-widest text-cyan-300 uppercase">Workshop · 0{index+1} / 03</p>
              <Link href={`/products/${product}/`} className="block text-sm sm:text-base font-semibold mt-1 hover:underline">{caption} ↗</Link>
            </div>
            {[-1,1].map(step => (
              <button key={step} type="button" aria-label={step === 1 ? 'Next workshop photo' : 'Previous workshop photo'}
                className="grid place-items-center size-11 rounded-full border border-white/40 hover:bg-white/15"
                onClick={() => setIndex(i => (i + step + photos.length) % photos.length)}>
                {step === 1 ? <ArrowRight size={18}/> : <ArrowLeft size={18}/>}
              </button>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft, ArrowRight, X, Maximize2 } from 'lucide-react';
import { products } from '../../data/products';

const categories = ['All', 'Industrial Ovens', 'Muffle Furnaces', 'Heaters', 'Controls'];
const oven = 'industrial-ovens';
const furnace = 'muffle-furnaces';
// Legacy filenames describe unrelated products. Captions follow the visible equipment.
const photo = (group, file, title, id) => ({
  group, title, id, src: '/images/product-gallery/' + file + '.jpeg'
});
const illustrations = products.filter(p => p.category === 'Heaters').map(p => ({
  id: p.id, title: p.name, group: 3, src: '/images/views/' + p.id + '.webp', illustrated: true
}));
const items = [
  photo(1, 'cartridge-heater-1', 'Industrial oven with control panel', oven),
  photo(2, 'muffle-furnace-1', 'Open furnace chamber', furnace),
  illustrations[0],
  photo(1, 'band-heater-1', 'Insulated oven door', oven),
  photo(2, 'muffle-furnace-4', 'Chamber heating elements', furnace),
  photo(1, 'muffle-furnace-3', 'Workshop installation', oven),
  photo(1, 'band-heater-4', 'Double-door oven', oven),
  photo(2, 'muffle-furnace-2', 'Furnace enclosure', furnace),
  ...illustrations.slice(1),
  photo(1, 'band-heater-2', 'Door locking mechanism', oven),
  photo(1, 'band-heater-3', 'Oven with mounted controls', oven),
  photo(1, 'cartridge-heater-3', 'Twin door assembly', oven),
  photo(4, 'thermocouple-3', 'Inside the electrical cabinet'),
  photo(4, 'cartridge-heater-2', 'Floor-standing control panel'),
  photo(4, 'thermocouple-1', 'Temperature controllers'),
  photo(4, 'thermocouple-2', 'Operator panel'),
];

export default function Gallery() {
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const visible = group ? items.filter(item => item.group === group) : items;
  const active = visible[index];
  function move(step) {
    setIndex(i => (i + step + visible.length) % visible.length);
  }
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-industrial-900 pt-32 sm:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-orange-700 dark:text-orange-400">
              <span className="h-0.5 w-10 bg-orange-500" /> Jeedimetla · Hyderabad
            </p>
            <h1 className="mt-4 font-montserrat text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white">Product Gallery</h1>
          </div>
          <Link href="/contact/" className="inline-flex items-center gap-3 border-b-2 border-orange-500 py-2 font-semibold text-sm">
            Request a quote <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="mt-9 mb-6 flex flex-wrap gap-2 items-center" role="group" aria-label="Filter gallery">
          {categories.map((name, i) => (
            <button key={name} type="button" aria-pressed={group === i}
              onClick={() => { setIndex(0); setGroup(i); }}
              className="rounded-full px-4 py-2.5 text-sm font-medium border border-gray-300 dark:border-white/20 hover:border-orange-500 aria-pressed:bg-orange-700 aria-pressed:border-orange-700 aria-pressed:text-white transition-colors">
              {name}
            </button>
          ))}
          <span role="status" className="ml-auto text-xs tabular-nums text-slate-600 dark:text-slate-400">{visible.length} images</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {visible.map((item, i) => {
            const wide = /cartridge-heater-1|muffle-furnace-3|thermocouple-3/.test(item.src);
            return (
              <button key={item.src} type="button" aria-label={`Enlarge ${item.title}`}
                onClick={() => { setIndex(i); dialog.current.showModal(); }}
                className={`group text-left flex flex-col overflow-hidden rounded-xl bg-white dark:bg-industrial-700 ring-1 ring-black/10 dark:ring-white/10 hover:ring-orange-500 focus-visible:outline-orange-500 ${wide ? 'lg:col-span-2' : ''}`}>
                <span className="block relative w-full overflow-hidden bg-white h-72 sm:h-64 lg:h-72">
                  <Image src={item.src} alt={item.title} fill loading={i === 0 ? 'eager' : 'lazy'}
                    className={`transition-transform duration-700 group-hover:scale-105 ${item.illustrated ? 'object-contain p-6' : 'object-cover'}`} />
                  <span className="absolute top-3 right-3 p-2 bg-slate-950/70 text-white rounded-full group-hover:bg-orange-700 transition-colors"><Maximize2 size={15} /></span>
                </span>
                <span className="block p-5">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">{categories[item.group]}{item.illustrated && ' · AI illustration'}</span>
                  <span className="block mt-1 text-base font-semibold leading-snug text-slate-950 dark:text-white">{item.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <dialog ref={dialog} aria-label="Image viewer" className="m-auto w-[96vw] max-w-6xl bg-gray-950 text-white rounded-xl backdrop:bg-black/90"
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="flex justify-between items-center px-4 py-2">
          <span className="text-sm tabular-nums">{index+1} / {visible.length} · {active.illustrated ? 'AI illustration' : 'Workshop photograph'}</span>
          <button className="p-3" aria-label="Close viewer" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <div className={`relative h-[55dvh] sm:h-[61dvh] ${active.illustrated ? 'bg-white' : 'bg-black'}`}>
          <Image src={active.src} alt={active.title} fill className="object-contain" />
        </div>
        <div className="flex justify-between items-center gap-3 p-4">
          <button className="p-3 border border-white/30 rounded-full hover:bg-orange-700" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
          <div className="text-center" aria-live="polite">
            <p className="font-semibold text-sm sm:text-lg">{active.title}</p>
            <Link href={active.id ? `/products/${active.id}/` : '/contact/'} className="inline-flex items-center gap-1 text-orange-400 text-sm hover:underline">
              {active.id ? 'View product' : 'Ask about controls'} <ArrowUpRight size={16}/>
            </Link>
          </div>
          <button className="p-3 border border-white/30 rounded-full hover:bg-orange-700" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={20}/></button>
        </div>
      </dialog>
    </main>
  );
}

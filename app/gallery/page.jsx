'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft, ArrowRight, X, Maximize2 } from 'lucide-react';

const categories = ['All photos', 'Industrial Ovens', 'Muffle Furnaces', 'Controls'];
const oven = 'industrial-ovens';
const furnace = 'muffle-furnaces';
// Legacy filenames describe unrelated products. Captions follow the visible equipment.
const photo = (group, file, title, id = 'panel-boards') => ({
  group, title, id, src: '/images/product-gallery/' + file + '.jpeg'
});
const items = [
  photo(1, 'cartridge-heater-1', 'Industrial oven with control panel', oven),
  photo(2, 'muffle-furnace-1', 'Open furnace chamber', furnace),
  photo(1, 'band-heater-1', 'Insulated oven door', oven),
  photo(1, 'muffle-furnace-3', 'Workshop installation', oven),
  photo(2, 'muffle-furnace-4', 'Chamber heating elements', furnace),
  photo(1, 'band-heater-4', 'Double-door oven', oven),
  photo(2, 'muffle-furnace-2', 'Furnace enclosure', furnace),
  photo(1, 'band-heater-2', 'Door locking mechanism', oven),
  photo(1, 'band-heater-3', 'Oven with mounted controls', oven),
  photo(1, 'cartridge-heater-3', 'Twin door assembly', oven),
  photo(3, 'thermocouple-3', 'Inside the electrical cabinet'),
  photo(3, 'cartridge-heater-2', 'Floor-standing control panel'),
  photo(3, 'thermocouple-1', 'Temperature controllers'),
  photo(3, 'thermocouple-2', 'Operator panel'),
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
        <div className="mt-8 mb-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center" role="group" aria-label="Filter gallery">
          {categories.map((name, i) => (
            <button key={name} type="button" aria-pressed={group === i}
              onClick={() => { setIndex(0); setGroup(i); }}
              className="rounded-full min-h-11 px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium border border-gray-300 dark:border-white/20 hover:border-orange-500 aria-pressed:bg-orange-700 aria-pressed:border-orange-700 aria-pressed:text-white transition-colors">
              {name}
            </button>
          ))}
          <span role="status" className="col-span-2 mt-1 sm:mt-0 sm:ml-auto text-right text-sm tabular-nums text-slate-600 dark:text-slate-400">{visible.length} photos</span>
        </div>
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 ${group === 2 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {visible.map((item, i) => {
            // Two landscape anchors fill four desktop rows. Keep filtered rows complete.
            const wide = (group === 0 && (i === 0 || i === 3)) || (group === 1 && i === 0);
            const tabletLead = visible.length % 2 === 1 && i === 0;
            return (
              <button key={item.src} type="button" aria-label={`Enlarge ${item.title}`}
                onClick={() => { setIndex(i); dialog.current.showModal(); }}
                className={`group min-w-0 text-left flex flex-col overflow-hidden rounded-xl bg-white dark:bg-industrial-700 ring-1 ring-black/10 dark:ring-white/10 hover:ring-orange-500 focus-visible:outline-orange-500 ${tabletLead ? 'sm:col-span-2' : ''} ${wide ? 'lg:col-span-2' : 'lg:col-span-1'}`}>
                <span className="block relative w-full overflow-hidden bg-slate-200 aspect-[4/3] sm:aspect-auto sm:h-72 lg:h-80 shrink-0">
                  <Image src={item.src} alt={item.title} fill loading={i === 0 ? 'eager' : 'lazy'}
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute top-3 right-3 p-2 bg-slate-950/70 text-white rounded-full group-hover:bg-orange-700 transition-colors"><Maximize2 size={15} /></span>
                </span>
                <span className="block px-5 py-4">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">{categories[item.group]}</span>
                  <span className="block mt-1.5 font-montserrat text-lg font-bold tracking-tight leading-6 text-balance text-slate-950 dark:text-white">{item.title}</span>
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
          <span className="text-sm tabular-nums">{index+1} / {visible.length} · Workshop photograph</span>
          <button className="p-3" aria-label="Close viewer" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <div className="relative h-[55dvh] sm:h-[61dvh] bg-black">
          <Image src={active.src} alt={active.title} fill className="object-contain" />
        </div>
        <div className="flex justify-between items-center gap-3 p-4">
          <button className="p-3 border border-white/30 rounded-full hover:bg-orange-700" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
          <div className="text-center" aria-live="polite">
            <p className="font-montserrat font-bold text-sm sm:text-lg">{active.title}</p>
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

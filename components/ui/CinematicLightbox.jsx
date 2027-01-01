'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { FileText, ImageIcon, X, ZoomIn } from 'lucide-react';

export default function CinematicLightbox({ product }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef(null);
  const views = [
    { label: 'Product image', src: product.preview, icon: ImageIcon },
    { label: product.photo ? 'Another oven' : 'Technical sheet', src: product.image, icon: FileText },
  ].filter(view => view.src);
  const { src, label } = views[selected];
  const alt = product.name + ' — ' + label;

  return (
    <section className="min-w-0" aria-label="Product images">
      {views.length > 1 && <div className="grid grid-cols-2 gap-1 rounded-md p-1 bg-gray-200 dark:bg-industrial-700 mb-3">
        {views.map(({label, icon: Icon}, index) => (
          <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}
            className="flex items-center justify-center gap-2 py-3 rounded-sm text-xs sm:text-sm font-semibold aria-pressed:bg-white aria-pressed:text-gray-950 aria-pressed:shadow-sm transition-colors">
            <Icon size={17} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>}
      <button type="button" aria-label={`Expand ${alt}`} onClick={() => dialog.current.showModal()}
        className="group relative block w-full aspect-[5/4] bg-white rounded-md overflow-hidden shadow-lg cursor-zoom-in">
        <Image key={src} src={src} alt={alt} fill loading="eager" className={product.catalogue ? 'object-contain p-5 bg-white' : 'object-contain'} />
        <span className="absolute bottom-3 right-3 bg-gray-900/90 text-white rounded-full p-2.5 group-hover:bg-orange-700 transition-colors">
          <ZoomIn aria-hidden="true" size={20} />
        </span>
      </button>
      <div className="mt-4 text-sm text-gray-600 dark:text-gray-400 flex flex-wrap justify-between gap-3">
        <span>{product.catalogue ? 'Catalogue image · Actual design may vary.' : product.photo ? 'Workshop photograph' : selected ? 'Confirm specifications before ordering.' : 'AI illustration · Actual design may vary.'}</span>
        <a className="text-cyan-800 dark:text-cyan-400 underline underline-offset-4" href={src} target="_blank" rel="noopener noreferrer">Open full size</a>
      </div>
      <dialog ref={dialog} aria-label={alt} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        className="m-auto w-[96vw] h-[92dvh] bg-transparent backdrop:bg-black/85">
        <div className="relative w-full h-full">
          <Image src={src} alt={alt} fill loading="lazy" className={product.catalogue ? 'object-contain p-5 bg-white' : 'object-contain'} />
          <button type="button" aria-label="Close image" className="absolute right-2 top-2 p-3 rounded-full text-white bg-gray-900" onClick={() => dialog.current.close()}>
            <X />
          </button>
        </div>
      </dialog>
    </section>
  );
}

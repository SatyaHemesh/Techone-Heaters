import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../../data/products';

export const metadata = {
  title: 'Industrial Ovens, Muffle Furnaces & Heaters',
  description: 'Browse ovens, furnaces, heaters, heating equipment, temperature sensors and electrical controls from Techone Heaters.',
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-industrial-800 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="text-xs tracking-widest uppercase font-bold text-orange-700 dark:text-orange-400">Techone Heaters</p>
        <h1 className="mt-3 font-montserrat text-4xl sm:text-6xl font-extrabold tracking-tight dark:text-white">Product Catalogue</h1>
        <nav id="catalogue" aria-label="Product categories" className="scroll-mt-28 mt-8 flex gap-2 flex-wrap">
          {categories.map(c => (
            <a key={c.id} href={`#${c.id}`} className="rounded-full px-4 py-3 text-sm font-semibold border border-gray-300 dark:border-white/20 hover:border-orange-500 hover:text-orange-700 dark:hover:text-orange-400">{c.name}</a>
          ))}
        </nav>
        {categories.map(c => {
          const items = c.groups.flatMap(group => group.items);
          return (
            <section key={c.id} id={c.id} className="scroll-mt-28 mt-14">
              <div className="flex items-center justify-between gap-4 border-b border-gray-300 dark:border-white/15 pb-4 mb-6">
                <h2 className="border-l-4 border-orange-600 pl-4 font-montserrat text-2xl sm:text-3xl font-bold tracking-tight dark:text-white">{c.name}</h2>
                <a href="#catalogue" className="text-sm font-semibold text-cyan-800 dark:text-cyan-400 whitespace-nowrap">Categories ↑</a>
              </div>
              {c.groups.length > 1 && (
                <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2">
                  {c.groups.map(group => (
                    <a key={group.label} className="text-sm font-medium underline underline-offset-4 decoration-orange-500 hover:text-orange-600"
                      href={`#range-${group.items[0].id}`}>{group.label}</a>
                  ))}
                </div>
              )}
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(p => (
                  <Link id={`range-${p.id}`} key={p.id} href={`/products/${p.id}/`} prefetch={false}
                    className={`group scroll-mt-28 rounded-xl bg-white dark:bg-industrial-700 overflow-hidden shadow-sm ring-1 ring-black/10 dark:ring-white/10 hover:ring-orange-500 ${items.length === 1 ? 'sm:col-span-2 lg:col-span-3 sm:grid sm:grid-cols-3 items-center' : ''}`}>
                    <div className="bg-white relative aspect-[5/3] overflow-hidden">
                      <Image src={p.preview} alt={p.name} fill className={`transition-transform duration-500 group-hover:scale-105 ${p.photo ? 'object-cover' : 'object-contain p-4'}`} />
                    </div>
                    <div className="p-5 sm:col-span-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-orange-700 dark:text-orange-400">{p.subcategory}</p>
                      <h3 className="flex justify-between gap-3 mt-2 font-montserrat text-xl font-bold leading-7 tracking-tight dark:text-white">{p.name}<ArrowUpRight className="shrink-0" /></h3>
                      <p className="font-arimo text-base leading-6 mt-3 text-gray-600 dark:text-gray-300">{p.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
              {c.id === 'furnaces' && <Link className="mt-5 inline-block underline underline-offset-4 text-cyan-800 dark:text-cyan-400" href="/contact/?product=other-furnace">Enquire about another furnace type</Link>}
            </section>
          );
        })}
      </div>
    </main>
  );
}

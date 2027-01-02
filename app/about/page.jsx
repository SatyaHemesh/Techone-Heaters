import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'About Us',
  description: 'Meet Techone Heaters, a manufacturer of industrial ovens, muffle furnaces and electric heaters in Jeedimetla, Hyderabad since 2018.',
};

const ranges = [
  ['Industrial ovens', 'ovens', 'For drying and curing, start with the largest part, the batch weight and the space needed for airflow.'],
  ['Muffle furnaces', 'furnaces', 'For laboratory and industrial heat treatment, specify chamber dimensions, holding time and temperature. Selected models reach 1400°C.'],
  ['Electric heaters', 'heaters', 'For a replacement heater, send the dimensions, voltage and wattage. For a new installation, describe the material being heated.'],
];

export default function AboutPage() {
  return (
    <main className="bg-white dark:bg-industrial-900 text-slate-950 dark:text-white pt-28 md:pt-36 pb-20">
      <div className="max-w-7xl px-5 sm:px-8 mx-auto">
        <section className="grid lg:grid-cols-2 items-center gap-10 lg:gap-16">
          <div className="hero-content">
            <p className="uppercase text-xs tracking-[0.18em] font-bold text-cyan-800 dark:text-cyan-400">About Techone Heaters</p>
            <h1 className="font-montserrat font-extrabold tracking-tight text-4xl sm:text-5xl xl:text-6xl leading-tight mt-5">Our workshop in <span className="text-orange-700 dark:text-orange-500">Hyderabad</span></h1>
            <div className="font-arimo text-lg leading-relaxed text-slate-600 dark:text-slate-300 space-y-4 mt-6">
              <p>Techone Heaters began in Hyderabad in 2018. At our Jeedimetla workshop, we manufacture industrial ovens, muffle furnaces and electric heaters.</p>
              <p>Our customers use this equipment to cure powder coatings, heat moulding machines and process materials in laboratories. We also supply temperature sensors and control panels.</p>
            </div>
            <dl className="grid grid-cols-2 gap-5 border-t border-slate-200 dark:border-white/20 mt-7 pt-6">
              {[['Proprietor','Kadali Ram'],['Established','2018']].map(([label,value]) => (
                <div key={label}><dt className="text-sm text-slate-600 dark:text-slate-300">{label}</dt><dd className="font-montserrat font-bold text-lg mt-1">{value}</dd></div>
              ))}
            </dl>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src="/images/product-gallery/muffle-furnace-3.jpeg" alt="Industrial oven and control cabinet on the workshop floor" fill loading="eager" fetchPriority="high" className="object-cover"/>
            </div>
            <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
              <span>Industrial oven installation</span>
              <Link className="font-semibold text-cyan-800 dark:text-cyan-300 hover:underline" href="/gallery/">View workshop gallery ↗</Link>
            </figcaption>
          </figure>
        </section>
        <section className="mt-16 lg:mt-24">
          <h2 className="font-montserrat text-3xl sm:text-4xl font-bold tracking-tight">What we build</h2>
          <div className="grid md:grid-cols-3 gap-7 mt-8">
            {ranges.map(([title,id,details]) => (
              <article key={id} className="border-t-2 border-orange-500 pt-5">
                <h3 className="font-montserrat font-bold text-xl">
                  <Link href={`/products/#${id}`} className="flex items-center justify-between gap-3 hover:underline">{title}<ArrowUpRight className="shrink-0" size={20}/></Link>
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{details}</p>
              </article>
            ))}
          </div>
          <Link href="/contact/" className="inline-block rounded-md bg-orange-700 hover:bg-orange-800 text-white px-6 py-4 font-semibold mt-9">Discuss your requirements</Link>
        </section>
      </div>
    </main>
  );
}

import { products } from '../../data/products';
import SectionHeading from '../../components/ui/SectionHeading';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Industrial Ovens, Muffle Furnaces & Heaters',
  description: 'Explore our complete catalog of industrial heating solutions including industrial ovens, muffle furnaces and heaters.',
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-industrial-800 pt-32 pb-24 relative transition-colors duration-300">
      
      {/* Background Texture - Updated for Light/Dark */}
      <div className="absolute inset-0 z-0 opacity-20 dark:opacity-5 pointer-events-none bg-[linear-gradient(#9ca3af_1px,transparent_1px),linear-gradient(90deg,#9ca3af_1px,transparent_1px)] dark:bg-[linear-gradient(#4b5563_1px,transparent_1px),linear-gradient(90deg,#4b5563_1px,transparent_1px)] transition-colors duration-300" style={{ backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Industrial Catalog" subtitle="Precision Thermal Equipment" align="center" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {products.map((product) => (
            <div key={product.id} id={product.id === "ceramic-band-heater" ? "heaters" : undefined} className="scroll-mt-28 group relative bg-white dark:bg-industrial-700 border border-gray-200 dark:border-white/10 p-5 sm:p-6 flex flex-col h-full hover:border-cyan-500/50 dark:hover:border-cyan-500/50 transition-colors duration-500 shadow-sm hover:shadow-xl dark:shadow-2xl">
              
              <a href={`/products/${product.id}/`} aria-label={`View ${product.name}`} className="relative mb-5 block aspect-[5/3] overflow-hidden rounded-sm bg-white border border-gray-200">
                <Image src={product.photo || `/images/views/${product.id}.webp`} alt={product.photo ? product.name : `${product.name} illustration`} fill loading="lazy" className={`${product.photo ? "object-cover" : "object-contain"} transition-transform duration-500 hover:scale-105`} />
              </a>
              <span className="block mb-2 text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold">{product.category}</span>
              {/* Content */}
              <h3 className="font-montserrat text-xl xl:text-[22px] font-bold text-gray-900 dark:text-white mb-3 tracking-tight leading-7 text-balance md:min-h-14 transition-colors duration-300">{product.name}</h3>
              <p className="font-arimo text-base text-gray-700 dark:text-gray-300 mb-8 leading-6 grow transition-colors duration-300">
                {product.description}
              </p>

              {/* Action */}
              <Link href={`/products/${product.id}`} className="mt-auto relative inline-flex items-center justify-center px-6 py-3 font-bold text-gray-800 dark:text-white hover:text-white uppercase tracking-wider bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/20 hover:bg-cyan-600 dark:hover:bg-cyan-600 hover:border-cyan-500 transition-all duration-300 group/btn">
                <span className="flex items-center gap-2">
                  View Product <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
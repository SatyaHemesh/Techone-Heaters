'use client';

import { usePathname } from 'next/navigation';
import { MessageSquareText, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '../../lib/site';

export default function Footer() {
  const pathname = usePathname();
  return (
    <>
    {/^\/contact\/?$/.test(pathname) && (
      <section aria-label="Customer feedback" className="border-t border-orange-500/30 bg-orange-50 dark:bg-[#201912]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-9 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center text-center sm:text-left">
            <MessageSquareText aria-hidden="true" className="text-orange-600 dark:text-orange-400 shrink-0" size={36} />
            <div>
              <h2 className="font-montserrat text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">How was your experience with Techone?</h2>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">Share your feedback privately with our team on WhatsApp.</p>
            </div>
          </div>
          <Link href="/reviews/#review-form" className="flex w-full justify-center sm:w-auto items-center gap-3 rounded-sm bg-orange-700 hover:bg-orange-800 px-6 py-4 text-white font-semibold whitespace-nowrap transition-colors">
            Leave a Review <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    )}
    <footer className="bg-gray-100 dark:bg-industrial-900 border-t border-gray-200 dark:border-white/10 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6 group w-max">
              <div className="relative transition-transform duration-300 group-hover:scale-105 flex items-center">
                <Image 
                  src="/images/brand.webp" 
                  alt={`${siteConfig.company.tradeName} Logo`} 
                  width={100}
                  height={100}
                  className="w-auto h-16 md:h-20 object-contain"
                />
              </div>
              <div className="flex flex-col justify-center font-montserrat">
                <span className="text-gray-900 dark:text-white font-extrabold tracking-wider text-xl leading-none transition-colors">
                  TECHONE
                </span>
                <span className="text-orange-600 dark:text-orange-500 font-bold tracking-[0.25em] text-xs mt-1 leading-none transition-colors">
                  HEATERS
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed transition-colors mb-4">
              Reliable Manufacturers, Exporters and Suppliers of Electrical Heaters, Heating Elements, Industrial Ovens, Furnaces, Thermocouples and Sensors.
            </p>
          </div>

          {/* Quick Links (Equipment) */}
          <div>
            <h4 className="font-arimo text-gray-900 dark:text-white font-bold uppercase tracking-[0.15em] mb-6 transition-colors">Equipment</h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-3 gap-x-2">
              <li><Link href="/products/industrial-ovens/" className="text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">Industrial Ovens</Link></li>
              <li><Link href="/products/immersion-heaters/" className="text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">Immersion Heaters</Link></li>
              <li><Link href="/products/muffle-furnaces/" className="text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">Muffle Furnaces</Link></li>
              <li><Link href="/products/thermocouples-and-sensors/" className="text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm transition-colors">Thermocouples</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-2">
            <h4 className="font-arimo text-gray-900 dark:text-white font-bold uppercase tracking-[0.15em] mb-6 transition-colors">Manufacturing Unit & Office</h4>
            <div className="bg-white dark:bg-industrial-800 border border-gray-200 dark:border-white/10 p-5 sm:p-6 grid sm:grid-cols-2 gap-4 shadow-sm dark:shadow-none transition-colors duration-300">
              
              <div className="flex flex-col pr-2">
                <p className="font-arimo text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mb-2 font-bold uppercase tracking-[0.15em] transition-colors">Address</p>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 transition-colors">
                  {siteConfig.contact.address}
                </p>
              </div>

              <div className="flex flex-col sm:border-l border-gray-200 dark:border-white/10 sm:pl-4">
                <p className="font-arimo text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mb-2 font-bold uppercase tracking-[0.15em] transition-colors">Contact</p>
                
                {/* UPDATED: Calling primary and secondary variables from siteConfig */}
                <a href={`tel:${siteConfig.contact.primary.replace(/\s+/g, '')}`} className="text-xs sm:text-sm text-gray-900 dark:text-white font-bold mb-1 transition-colors hover:underline hover:decoration-orange-600 hover:underline-offset-4 block">
                  Cell: {siteConfig.contact.primary}
                </a>
                <a href={`tel:${siteConfig.contact.secondary.replace(/\s+/g, '')}`} className="text-xs sm:text-sm text-gray-900 dark:text-white font-bold mb-3 transition-colors hover:underline hover:decoration-orange-600 hover:underline-offset-4 block">
                  Cell: {siteConfig.contact.secondary}
                </a> 
                
                <a href={`mailto:${siteConfig.contact.email}`} className="text-xs sm:text-sm text-cyan-600 dark:text-cyan-400 hover:underline break-all transition-colors block">
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="sm:col-span-2 flex items-center gap-4 border-t border-gray-200 dark:border-white/10 pt-4">
                <span className="text-xs uppercase font-bold tracking-widest text-gray-600 dark:text-gray-400">GSTIN</span>
                <span className="font-montserrat text-sm font-semibold tracking-normal tabular-nums text-gray-900 dark:text-gray-200 select-all">{siteConfig.company.gstin}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-white/10 pt-8 pb-2 flex justify-center text-center transition-colors duration-300">
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium font-montserrat transition-colors">
            © {new Date().getFullYear()} {siteConfig.company.tradeName}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
    </>
  );
}
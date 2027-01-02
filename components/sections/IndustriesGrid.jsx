'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { Layers, Package, Beaker, Wrench } from 'lucide-react';

import Link from 'next/link';
import { industries } from '../../data/industries';

const icons = { 'plastic-moulding': Layers, 'packaging-machinery': Package, 'chemical-processing': Beaker, 'surface-coating': Wrench };

export default function IndustriesGrid() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-industrial-800 relative border-t border-gray-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Industries We Serve" subtitle="Industrial Applications" align="center" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          {industries.map((ind, idx) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.78, delay: (idx % 2) * 0.09 }}
              className="group relative bg-white dark:bg-industrial-700 border border-gray-200 dark:border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-colors duration-500 shadow-xl dark:shadow-2xl overflow-hidden"
            >
              {/* Decorative Blueprint Background - Light/Dark support */}
              <div className="absolute inset-0 opacity-20 dark:opacity-10 pointer-events-none bg-[linear-gradient(#9ca3af_1px,transparent_1px),linear-gradient(90deg,#9ca3af_1px,transparent_1px)] dark:bg-[linear-gradient(#4b5563_1px,transparent_1px),linear-gradient(90deg,#4b5563_1px,transparent_1px)] transition-colors duration-300" style={{ backgroundSize: '20px 20px' }}></div>
              
              {/* Icon Container */}
              <div className="w-16 h-16 bg-gray-50 dark:bg-industrial-900 border border-gray-200 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500 relative z-10 rounded-sm">
                {(() => { const Icon = icons[ind.id]; return <Icon className="text-cyan-600 dark:text-cyan-400" />; })()}
              </div>

              {/* Text Content */}
              <div className="relative z-10">
                <div className="h-0.5 w-12 bg-cyan-500 mb-4 group-hover:w-full transition-all duration-500"></div>
                <h3 className="font-montserrat text-xl sm:text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-tight mb-3 transition-colors duration-300">
                  <Link className="hover:underline" href={`/industries/#${ind.id}`}>{ind.name}</Link>
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-300">
                  {ind.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { products } from '../../../data/products';
import { notFound } from 'next/navigation';
import { ChevronRight, ShieldAlert, Cpu, Send } from 'lucide-react';
import Link from 'next/link';
import DownloadPdfButton from '../../../components/ui/DownloadPdfButton';
import CinematicLightbox from '../../../components/ui/CinematicLightbox';

// Generate static routes for all products to ensure ultra-fast loading
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.id,
  }));
}

// Dynamic metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) return { title: 'Product Not Found' };
  
  return {
    title: `${product.name}`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }) {
  // Await the params object in Next.js 14/15
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-industrial-900 pt-32 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 font-bold uppercase tracking-widest mb-12">
          <Link href="/" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/products" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Catalog</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 dark:text-white transition-colors">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <CinematicLightbox key={product.id} product={product} />

          {/* Right Column: Specifications & Data */}
          <div>
            <div className="mb-8 border-b border-gray-200 dark:border-white/10 pb-8 transition-colors duration-300">
              <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-sm mb-2 block transition-colors">
                <Link href={`/products/#${product.categoryId}`} className="hover:underline">{product.category}</Link> · {product.subcategory}
              </span>
              <h1 className="font-montserrat text-3xl sm:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white leading-tight tracking-tight text-balance mb-5 transition-colors">
                {product.name}
              </h1>
              <p className="font-arimo text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed transition-colors">
                {product.description}
              </p>
            </div>

            {product.id === 'industrial-ovens' && (
              <Link href="/products/#ovens" className="mb-8 inline-block font-semibold text-cyan-800 dark:text-cyan-400 underline underline-offset-4">
                Explore oven types, cabinets and conveyors
              </Link>
            )}
            {/* Features List */}
            <div className="mb-12">
              <h3 className="text-gray-900 dark:text-white font-bold uppercase tracking-widest mb-6 flex items-center gap-2 transition-colors">
                <Cpu className="w-5 h-5 text-orange-500" /> {product.catalogue ? 'Details for your quote' : 'Core engineering features'}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="bg-white dark:bg-industrial-800 border border-gray-200 dark:border-white/5 p-4 flex items-start gap-3 transition-colors duration-300 shadow-sm dark:shadow-none">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0"></div>
                    <span className="font-arimo text-base font-medium text-gray-700 dark:text-gray-300 transition-colors">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industrial Trust Badges */}
            <div className="flex gap-4 mb-12">
              <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900/50 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-300">
                <ShieldAlert className="w-4 h-4" /> Custom options
              </div>
              <div className="flex items-center gap-2 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-900/50 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-300">
                Export Quality
              </div>
            </div>

            {/* Action Buttons (Perfectly Synced Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              
              {/* Primary Action: Request Quote */}
              <Link 
                href={`/contact/?product=${product.id}`} 
                className="flex items-center justify-center gap-2 px-6 py-4 font-bold text-white uppercase tracking-widest text-sm bg-orange-600 hover:bg-orange-700 transition-all duration-300 rounded-sm shadow-md hover:shadow-orange-600/30 group h-full"
              >
                <Send className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                Request Quote
              </Link>
              
              {/* Secondary Action: Download PDF */}
              <div className="h-full">
                <DownloadPdfButton product={product} />
              </div>

            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
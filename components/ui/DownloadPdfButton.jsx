import { Download } from 'lucide-react';

export default function DownloadPdfButton({ product }) {
  return (
    <a download href={`/catalogs/${product.id}.pdf`}
       className="flex items-center justify-center gap-2 px-6 py-4 text-orange-600 dark:text-orange-400 font-bold uppercase text-sm border border-orange-600 rounded-sm">
      <Download size={20} /> Download product overview
    </a>
  );
}

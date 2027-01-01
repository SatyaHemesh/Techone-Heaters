import '../app/globals.css';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ThemeProvider } from '../components/providers/ThemeProvider';
import BackToTop from '../components/ui/BackToTop'; 

import '@fontsource/poppins/latin-300.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/montserrat/latin-800.css';
import '@fontsource/montserrat/latin-900.css';
import '@fontsource/arimo/latin-400.css';
import '@fontsource/arimo/latin-500.css';
import '@fontsource/arimo/latin-600.css';
import '@fontsource/arimo/latin-700.css';
import '@fontsource/great-vibes/latin-400.css';
// Advanced SEO Metadata Injection
export const metadata = {
  icons: { icon: "/images/brand.webp" },
  title: {
    default: 'TECHONE HEATERS | Premium Industrial Heating Solutions',
    template: '%s | TECHONE HEATERS',
  },
  description: 'Leading manufacturers and exporters of custom industrial electrical heaters, industrial ovens, furnaces, and highly accurate thermocouples based in Hyderabad, India.',
  keywords: [
    'Industrial Heaters', 
    'Heating Elements Manufacturer', 
    'Band Heaters', 
    'Cartridge Heaters', 
    'Thermocouples', 
    'Muffle Furnaces', 
    'Industrial Ovens Hyderabad',
    'Techone Heaters Jeedimetla',
    'Custom Thermal Engineering'
  ],
  openGraph: {
    title: 'TECHONE HEATERS | Industrial Heating Solutions',
    description: 'Export-quality thermal engineering, manufacturing, and supply based in Jeedimetla.',
    siteName: 'Techone Heaters',
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      
      <body className={`bg-gray-50 text-gray-900 dark:bg-industrial-800 dark:text-gray-300 antialiased overflow-x-hidden max-w-full transition-colors duration-300`}>
        
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="flex flex-col min-h-screen w-full overflow-x-hidden relative">
            <Navbar />
            <div className="grow w-full">
              {children}
            </div>
            <Footer />
          </div>
          
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
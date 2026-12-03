import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jilluxuryhomes.com';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'JIL Luxury Homes | Luxury Short Stays in Oyarifa, Accra',
  description: 'Beautiful, fully furnished luxury homes and serviced apartments in Oyarifa and Spintex, Accra. Book direct with JIL Luxury Homes.',
  keywords: ['luxury short stays Oyarifa', 'serviced apartments Accra', 'short stay homes Ghana', 'JIL Luxury Homes'],
  alternates: { canonical: '/' },
  icons: { icon: '/logo/jil-logo-modern-standard.png', shortcut: '/logo/jil-logo-modern-standard.png', apple: '/logo/jil-logo-modern-standard.png' },
  openGraph: { title: 'JIL Luxury Homes | Luxury Short Stays in Oyarifa, Accra', description: 'Book beautiful, fully furnished homes direct in Accra.', type: 'website', url: '/', siteName: 'JIL Luxury Homes', locale: 'en_GH', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'JIL Luxury Homes — luxury short stays in Accra' }] },
  twitter: { card: 'summary_large_image', title: 'JIL Luxury Homes', description: 'Luxury short stays in Oyarifa and Spintex, Accra.', images: ['/opengraph-image'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
};
const schema = { '@context':'https://schema.org', '@type':'LodgingBusiness', name:'JIL Luxury Homes', description:'Luxury short-stay homes and serviced apartments in Accra, Ghana.', telephone:'+233556490443', email:'jilluxuryhomes@gmail.com', address:{'@type':'PostalAddress',streetAddress:'Rehoboth Courts, Oyarifa',addressLocality:'Accra',addressCountry:'GH'}, checkinTime:'14:00', checkoutTime:'11:00', areaServed:['Oyarifa','Spintex','Accra'] };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />{children}</body></html>; }

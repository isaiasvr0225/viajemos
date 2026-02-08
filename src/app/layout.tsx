import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '@/styles/globals.scss';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Viajemos - Alquiler de Autos',
  description: 'Encuentra las mejores ofertas de alquiler de autos con seguros incluidos',
  keywords: ['alquiler de autos', 'rent a car', 'Colombia', 'viajes'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={poppins.variable}>
      <body className={poppins.className}>
        <div className="app">{children}</div>
      </body>
    </html>
  );
}

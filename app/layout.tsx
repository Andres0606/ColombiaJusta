import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
export const metadata: Metadata = {
  title: 'Fundación Colombia Digna y Libre | Derechos Humanos',
  description: 'Orientación ciudadana para la defensa y protección de los derechos humanos.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" suppressHydrationWarning><body><Header/><main>{children}</main><Footer/><WhatsAppButton/></body></html>;
}

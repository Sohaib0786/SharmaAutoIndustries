import './globals.css';
import { Providers } from '@/context/Providers';

export const metadata = {
  title: 'Sharma Auto Industries – Automotive Electrical Components & Wire Harnesses',
  description: 'B2B catalog, custom wire-harness quotations and dealer portal.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}

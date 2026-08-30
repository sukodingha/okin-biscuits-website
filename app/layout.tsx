import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Okin Biscuits',
  description: 'The legendary taste of Okin is back.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

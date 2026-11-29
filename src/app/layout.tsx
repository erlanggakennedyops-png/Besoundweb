import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'BESOUND · Feel every sound', description: 'BESOUND music player', manifest: '/manifest.webmanifest', appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'BESOUND' } };
export const viewport: Viewport = { themeColor: '#17120f', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }

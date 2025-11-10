import './globals.css'
import { inter } from './ui/fonts';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" style={{ height: '100%' }}>
            <body className={`${inter.className} antialiased bg-amber-950 m-0 p-0`}>{children}</body>
        </html>
    );
}
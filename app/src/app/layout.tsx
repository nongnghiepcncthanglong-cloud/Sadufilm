import './globals.css'; import type { Metadata } from 'next';
export const metadata:Metadata={title:'SADUFILM | Rạp phim riêng',description:'Nền tảng xem phim và quản lý video SADUFILM'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi"><body>{children}</body></html>}

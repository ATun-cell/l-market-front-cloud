import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from "@/app/context/AuthContext";

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '抽奖 - 营销平台展示',
  description: 'by Atun',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
    return (
        <html lang="zh">
        <body>
        <AuthProvider>{children}</AuthProvider>
        </body>
        </html>
    );
}

import type React from "react"
import type { Metadata } from "next"
import Vazirmatn from 'next/font/local';
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const vazirmatn = Vazirmatn({
  src: '../public/fonts/Vazirmatn-Regular.ttf',
  subsets: ["arabic"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "های‌وارد - راهنمای جامع بخش‌های بیمارستان",
  description: "راهنمای کامل بیماران برای تمامی بخش‌های بیمارستان از نوبت‌گیری تا ترخیص و فالوآپ",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazirmatn.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

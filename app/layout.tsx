import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Senior House — Dokumenty sdílené bezpečně',
  description: 'SENIOR HOUSE je koordinační platforma péče, která pomáhá seniorům a jejich rodinám najít, financovat a spravovat péči — jasně, eticky a bez chaosu.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Lora:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Harshrajsinh Gohil | Next-Gen 3D Developer',
  description: 'Portfolio of Harshrajsinh Gohil - Professional 3D Developer specializing in immersive web experiences, Three.js, and modern web technologies.',
  keywords: ['3D Developer', 'Three.js', 'Web Development', 'Portfolio', 'Harshrajsinh Gohil'],
  authors: [{ name: 'Harshrajsinh Gohil' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

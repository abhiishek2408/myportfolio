import '../index.css';
import { Inter, Fraunces, Caveat, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  style: ['normal', 'italic'],
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  title: 'Abhishek Yadav — Full Stack & React Native App Developer',
  description: 'Portfolio of Abhishek Yadav, a 2026 B.Tech CSE graduate from LPU who builds full-stack web apps and mobile apps with React Native.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${caveat.variable} ${jetbrainsMono.variable} dark`}>
      <body>
        {children}
      </body>
    </html>
  )
}

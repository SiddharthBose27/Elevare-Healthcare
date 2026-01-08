import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/lib/auth-context'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Elevare - Mental Health Support for Jammu & Kashmir Students',
  description: 'Stigma-free, empowering mental health support through AI-guided help, confidential counseling, resources in regional languages, and peer communities for students across Jammu & Kashmir.',
  keywords: 'mental health, Jammu Kashmir, student support, counseling, AI support, peer community, wellness',
  authors: [{ name: 'Elevare Team' }],
  openGraph: {
    title: 'Elevare - Mental Health Support for Jammu & Kashmir Students',
    description: 'Stigma-free, empowering mental health support through AI-guided help, confidential counseling, and peer communities.',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-inter`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}

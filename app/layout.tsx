import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'LaunchGood - Empower Change Through Giving',
  description: 'Support life-changing campaigns across the globe. Join thousands of donors making a real difference.',
  icons: {
    icon: '/images/Logos/LG Heart.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        {/* Navigation */}
        <nav className="bg-surface shadow-sm sticky top-0 z-50 h-[72px]">
          <div className="container-custom h-full">
            <div className="flex items-center justify-between h-full">
              {/* Logo */}
              <a href="/" className="flex items-center">
                <img 
                  src="/images/Logos/launchgood-logo-primary.svg" 
                  alt="LaunchGood" 
                  className="h-8 w-auto"
                />
              </a>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-6">
                <a href="/" className="text-base font-medium text-text hover:text-primary transition-colors">
                  Home
                </a>
                <a href="/campaigns" className="text-base font-medium text-text hover:text-primary transition-colors">
                  Browse Campaigns
                </a>
                <a href="/create" className="text-base font-medium text-text hover:text-primary transition-colors">
                  Start Campaign
                </a>
              </div>

              {/* CTA Buttons */}
              <div className="flex items-center gap-3">
                <a href="/campaigns" className="button-secondary hidden sm:inline-flex text-xs px-4 py-2">
                  Explore
                </a>
                <a href="/create" className="button-primary text-xs px-4 py-2">
                  Start
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        {children}

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              {/* About */}
              <div>
                <h6 className="text-white mb-4">About Us</h6>
                <p className="text-small text-gray-400">
                  Empowering change through compassionate giving. Join thousands making a difference.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h6 className="text-white mb-4">Quick Links</h6>
                <ul className="space-y-2">
                  <li>
                    <a href="/campaigns" className="text-small text-gray-400 hover:text-white transition-colors">
                      Browse Campaigns
                    </a>
                  </li>
                  <li>
                    <a href="/create" className="text-small text-gray-400 hover:text-white transition-colors">
                      Start Campaign
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-small text-gray-400 hover:text-white transition-colors">
                      How It Works
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h6 className="text-white mb-4">Support</h6>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-small text-gray-400 hover:text-white transition-colors">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-small text-gray-400 hover:text-white transition-colors">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-small text-gray-400 hover:text-white transition-colors">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h6 className="text-white mb-4">Legal</h6>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-small text-gray-400 hover:text-white transition-colors">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-small text-gray-400 hover:text-white transition-colors">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-small text-gray-400 hover:text-white transition-colors">
                      Cookie Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-800 text-center">
              <p className="text-small text-gray-400">
                © 2024 LaunchGood. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

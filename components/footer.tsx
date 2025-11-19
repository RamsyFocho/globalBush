import Link from 'next/link'
import Image from 'next/image'
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react'
import { SiTiktok } from 'react-icons/si'

export function Footer() {
  return (
    <footer className="bg-white text-gray-600 border-t">
      <div className="container mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12 pb-8 border-b border-gray-200">
          {/* Company Info */}
          <div>
            <h3 className="text-gray-800 font-medium mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about-policy"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  About Global Bush Travel
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  How We Work
                </Link>
              </li>              
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gray-800 font-medium mb-4">Discover</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Flights
                </Link>
              </li>
              <li>
                <Link
                  href="/hotels"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Hotels
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/holiday"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Holiday Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/transfers"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Airport Transfers
                </Link>
              </li>
              <li>
                <Link
                  href="/visa"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Visa Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Terms and Settings */}
          <div>
            <h3 className="text-gray-800 font-medium mb-4">
              Terms and settings
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/terms-conditions"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Accessibility Statement
                </Link>
              </li>
              <li>
                <Link
                  href="/cancellation"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-gray-800 font-medium mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/holiday"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  Manage your trips
                </Link>
              </li>
            </ul>
          </div>

          {/* Get in Touch Section - Updated to match other sections */}
          <div>
            <h3 className="text-gray-800 font-medium mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@globalbushtratour.com"
                  className="text-gray-600 hover:text-primary text-sm"
                >
                  info@globalbushtratour.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-600 text-sm">(+237) 233 47 70 00</p>
                  <p className="text-gray-600 text-sm">(+237) 677 24 66 24</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-600 text-sm">Douala Cameroun</p>
                  <p className="text-gray-600 text-sm">
                    Carrefour Eto'o Bonamoussadi
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-gray-600 text-sm">24/7 Customer Support</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Links with Icons */}
        <div className="mb-8">
          <h3 className="text-gray-800 font-medium mb-4 text-center">
            Follow Us
          </h3>
          <div className="flex justify-center items-center gap-6">
            <Link
              href="https://www.facebook.com/globalbush"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className="w-6 h-6" />
            </Link>
            <Link
              href="https://x.com/Globalbusht"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="w-6 h-6" />
            </Link>
            <Link
              href="https://www.instagram.com/globalbushtours/"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-6 h-6" />
            </Link>
            <Link
              href="https://www.tiktok.com/@globalbushtravel"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiTiktok className="w-5 h-5" />
            </Link>
            <Link
              href="https://www.youtube.com/@globalbushtourism"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube className="w-6 h-6" />
            </Link>
            <Link
              href="https://www.linkedin.com/company/global-bush-travel-and-tourism-agency"
              className="text-gray-600 hover:text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-6 h-6" />
            </Link>
          </div>
        </div>
        <div className="mb-8">
          <h3 className="text-gray-800 font-medium mb-4 text-center">
            Accepted Payment Methods
          </h3>
          <div className="flex justify-center items-center gap-4 md:gap-6 lg:gap-8 flex-wrap">
            <div className="w-[29%] h-16 md:w-28 md:h-20 lg:w-32 lg:h-20 bg-white border rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <Image
                src="/visa-logo.png"
                alt="Visa"
                width={70}
                height={40}
                className="object-contain w-16 h-10 md:w-20 md:h-12 lg:w-24 lg:h-14"
              />
            </div>
            <div className="w-[29%] h-16 md:w-28 md:h-20 lg:w-32 lg:h-20 bg-white border rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <Image
                src="/mastercard-logo.png"
                alt="Mastercard"
                width={70}
                height={40}
                className="object-contain w-16 h-10 md:w-20 md:h-12 lg:w-24 lg:h-14"
              />
            </div>
            <div className="w-[29%] h-16 md:w-28 md:h-20 lg:w-32 lg:h-20 bg-white border rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <Image
                src="/paypal-logo.png"
                alt="PayPal"
                width={70}
                height={40}
                className="object-contain w-16 h-10 md:w-20 md:h-12 lg:w-24 lg:h-14"
              />
            </div>
            <div className="w-[29%] h-16 md:w-28 md:h-20 lg:w-32 lg:h-20 bg-white border rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <Image
                src="/momo-pay.png"
                alt="MTN Money | Global Bush Travel"
                width={70}
                height={40}
                className="object-cover w-16 h-10 md:w-20 md:h-12 lg:w-24 lg:h-14"
              />
            </div>
            <div className="w-[29%] h-16 md:w-28 md:h-20 lg:w-32 lg:h-20 bg-white border rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <Image
                src="/orange-logo.png"
                alt="Orange Money"
                width={70}
                height={40}
                className="object-contain w-16 h-10 md:w-20 md:h-12 lg:w-24 lg:h-14"
              />
            </div>
          </div>
        </div>

        {/* Payment Methods - Increased Size */}
        <div className="text-center">
          <p className="text-gray-600 mb-6 border-t pt-2.5">
            Copyright &copy; 2010-{new Date().getFullYear()} Global Bush
            Travel™. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

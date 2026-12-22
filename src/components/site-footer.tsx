
import { Link } from 'react-router-dom'
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from 'lucide-react'
import { site } from '@/lib/site'
import { BookLink } from '@/components/book-link'
import { FaFacebook, FaInstagram } from 'react-icons/fa'

const serviceLinks = [
  { name: 'Hydra Facial', href: '/services/hydra-facial' },
  { name: 'Medical Grade Facials', href: '/services/medical-grade-facials' },
  { name: 'Skin Brightening', href: '/services/skin-brightening' },
  { name: 'IPL Skin Treatments', href: '/services/ipl-therapy' },
  { name: 'Microneedling', href: '/services/microneedling' },
  { name: 'Dermabrasion & Skin Resurfacing', href: '/services/microdermabrasion' },
  { name: 'Laser Hair Removal', href: '/services/laser-hair-removal' },
  { name: 'Algae Peel Treatments', href: '/services/algae-peel' },
  { name: 'Scalp Rejuvenation', href: '/services/scalp-rejuvenation' },
  { name: 'Lymphatic Drainage Massage', href: '/services/lymph-massage' },
  { name: 'Body Treatments & Massage', href: '/services/body-treatments' },
  { name: 'Packages & Special Offers', href: '/services/special-offers' },
]

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
]

const socialLinks = {
  instagram: 'https://www.instagram.com/gowith_theglowmedspa/',
  facebook: 'https://web.facebook.com/profile.php?id=61580581867259&_rdc=1&_rdr#',
}

const footerHeading =
  'mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-white'

const footerLink =
  'text-sm leading-relaxed text-ink-foreground/65 transition-colors duration-200 hover:text-[#e8b4a6]'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-8xl gap-x-10 gap-y-12 px-5 py-6 pt-16 md:px-20 lg:grid-cols-[1.35fr_2fr_0.8fr_1.15fr] lg:gap-x-8 xl:gap-x-12">

        {/* Brand */}
        <div className="flex flex-col items-start">
          <img
            src="/images/gwg-logo.png"
            alt="Go with the Glow — Medspa by Dr. Somia Khurram"
            className="h-auto w-32"
          />

          <p className="mt-6 max-w-sm text-sm leading-5 text-ink-foreground/70">
            Go with the Glow is a welcoming medical aesthetics and skincare
            destination by Dr. Somia Khurram in Milton, Ontario. We offer
            personalized facial treatments, advanced skin rejuvenation,
            laser services and wellness experiences designed to help you
            care for your skin, feel confident and bring out your natural glow.
          </p>
        </div>

        {/* Treatments - two side-by-side lists */}
        <div>
          <div className="grid grid-cols-2 gap-x-5">
            {/* First treatment column */}
            <div>
              <h3 className={footerHeading}>Our Treatments</h3>

              <div className="flex flex-col items-start gap-3">
                {serviceLinks.slice(0, 6).map((service) => (
                  <Link
                    key={service.href}
                    to={service.href}
                    className={footerLink}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Second treatment column */}
            <div>
              <h3 className={footerHeading}>More To Explore</h3>

              <div className="flex flex-col items-start gap-3">
                {serviceLinks.slice(6, 12).map((service) => (
                  <Link
                    key={service.href}
                    to={service.href}
                    className={footerLink}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className={footerHeading}>Quick Links</h3>

          <div className="flex flex-col items-start gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={footerLink}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Visit & Contact */}
        <div>
          <h3 className={footerHeading}>Visit Us</h3>

          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-[#e8b4a6] " />
              <p className="text-sm leading-7 text-ink-foreground/70 hover:text-[#e8b4a6]">
                {site.location}
              </p>
            </div>

            <div
              className="flex items-center gap-3 text-sm text-ink-foreground/70 transition-colors hover:text-[#e8b4a6]"
            >
              <Phone className="size-4 shrink-0 text-[#e8b4a6]" />
              {site.phone}
            </div>

            <div
              className="flex items-start gap-3 break-all text-sm text-ink-foreground/70 transition-colors hover:text-[#e8b4a6]"
            >
              <Mail className="mt-0.5 size-4 shrink-0 text-[#e8b4a6]" />
              {site.email}
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-7">
            <p className="mb-3 text-xs uppercase tracking-[0.16em] text-ink-foreground/50">
              Follow Us
            </p>

            <div className="flex items-center gap-3">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-200 hover:border-[#e8b4a6] hover:bg-[#e8b4a6] hover:text-[#2a1d1f]"
              >
                <FaInstagram className="size-4" />
              </a>

              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-200 hover:border-[#e8b4a6] hover:bg-[#e8b4a6] hover:text-[#2a1d1f]"
              >
                <FaFacebook className="size-4" />
              </a>
            </div>
          </div>

          {/* Existing booking button */}
          <div className="mt-7">
            <BookLink size="sm" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center md:flex-row md:px-8 md:text-left">
          <p className="text-xs leading-6 text-ink-foreground/50">
            © {new Date().getFullYear()} Go with the Glow Medspa by Dr. Somia Khurram.
            All rights reserved.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-ink-foreground/60 transition-colors hover:text-[#e8b4a6]"
          >
            Back to Home
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

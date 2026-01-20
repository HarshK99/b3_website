import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { Stack } from '@/components/ui/stack';
import { footerData } from './footerData';

export const Footer = () => {
  return (
    <footer className="bg-surface-secondary text-foreground py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div>
            <Link href={footerData.logo.href} className="flex items-center space-x-2 mb-4">
              {footerData.logo.image && (
                <Image
                  src={footerData.logo.image}
                  alt={footerData.logo.text}
                  width={40}
                  height={40}
                  className="h-10 w-auto"
                />
              )}
              <span className="text-xl font-bold">{footerData.logo.text}</span>
            </Link>
            <p className="text-text-secondary text-sm">{footerData.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerData.links.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-text-secondary hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {footerData.links.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-text-secondary hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <div className="text-text-secondary text-sm space-y-2">
              <p>{footerData.contact.address}</p>
              <p>{footerData.contact.phone}</p>
              <p>{footerData.contact.email}</p>
            </div>
            <div className="flex space-x-4 mt-4">
              {footerData.social.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  className="text-text-secondary hover:text-accent transition-colors"
                  aria-label={social.platform}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-text-secondary text-sm">{footerData.copyright}</p>
        </div>
      </Container>
    </footer>
  );
};
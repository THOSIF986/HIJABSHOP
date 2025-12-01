import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

export default function Footer() {
  const footerLinks = {
    'Shop': ['New Arrivals', 'Best Sellers', 'Collections', 'Gift Cards', 'Sale'],
    'About': ['Our Story', 'Sustainability', 'Careers', 'Press', 'Stores'],
    'Customer Service': ['Contact Us', 'Shipping & Returns', 'Size Guide', 'FAQs', 'Track Order'],
    'Legal': ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
  };

  return (
    <footer className="bg-gray-50 mt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-black transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-xl mb-2">BUSHRA HIJABS</h2>
            <p className="text-sm text-gray-600">
              © 2025 Bushra Hijabs. All rights reserved.
            </p>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Follow Us:</span>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Twitter className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}

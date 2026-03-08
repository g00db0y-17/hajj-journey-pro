import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Footer() {
  const { settings } = useApp();

  return (
    <footer className="green-gradient text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                <span className="text-foreground font-display font-bold text-lg">ح</span>
              </div>
              <span className="font-display font-bold text-xl">{settings.agencyName}</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Your trusted partner for a blessed and comfortable Hajj journey. We provide comprehensive services to make your pilgrimage memorable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg text-secondary mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'Hajj Packages', path: '/packages' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },
              ].map(link => (
                <Link key={link.path} to={link.path} className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg text-secondary mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <p className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-secondary" /> {settings.phone}</p>
              <p className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-secondary" /> {settings.email}</p>
              <p className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-secondary" /> {settings.address}</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-display font-semibold text-lg text-secondary mb-4">Follow Us</h3>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, url: settings.socialLinks.facebook },
                { Icon: Twitter, url: settings.socialLinks.twitter },
                { Icon: Instagram, url: settings.socialLinks.instagram },
                { Icon: Youtube, url: settings.socialLinks.youtube },
              ].map(({ Icon, url }, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-secondary hover:text-foreground transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-primary-foreground/50">
          <span>© {new Date().getFullYear()} {settings.agencyName}. All rights reserved.</span>
          <Link to="/admin/login" className="hover:text-secondary transition-colors">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}

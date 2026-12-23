import React from 'react';
import { useRouter } from '../hooks/useRouter';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { navigate } = useRouter();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#103D2C] text-[#E8F3EC] border-t border-[#176B45]/40 pt-14 pb-10">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#176B45]/30">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <a href="/" onClick={(e) => handleLinkClick(e, '/')} aria-label="LankaProperty.lk Home">
                <BrandLogo variant="dark" />
              </a>
            </div>
            <p className="text-sm text-[#A3B8AD] leading-relaxed max-w-sm">
              Sri Lanka’s property marketplace for buying, selling, and renting land, houses, apartments, hotels, and business properties across all 25 districts.
            </p>
          </div>

          {/* Property Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Property Categories</h4>
            <ul className="space-y-2 text-sm text-[#A3B8AD]">
              <li>
                <a
                  href="/properties?type=land"
                  onClick={(e) => handleLinkClick(e, '/properties?type=land')}
                  className="hover:text-white transition-colors"
                >
                  Land for Sale
                </a>
              </li>
              <li>
                <a
                  href="/properties?type=house"
                  onClick={(e) => handleLinkClick(e, '/properties?type=house')}
                  className="hover:text-white transition-colors"
                >
                  Houses for Sale &amp; Rent
                </a>
              </li>
              <li>
                <a
                  href="/properties?type=apartment"
                  onClick={(e) => handleLinkClick(e, '/properties?type=apartment')}
                  className="hover:text-white transition-colors"
                >
                  Apartments
                </a>
              </li>
              <li>
                <a
                  href="/properties?type=hotel"
                  onClick={(e) => handleLinkClick(e, '/properties?type=hotel')}
                  className="hover:text-white transition-colors"
                >
                  Hotels &amp; Resorts
                </a>
              </li>
              <li>
                <a
                  href="/properties?type=business"
                  onClick={(e) => handleLinkClick(e, '/properties?type=business')}
                  className="hover:text-white transition-colors"
                >
                  Business &amp; Commercial
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Districts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Popular Districts</h4>
            <ul className="space-y-2 text-sm text-[#A3B8AD]">
              <li>
                <a
                  href="/districts/colombo"
                  onClick={(e) => handleLinkClick(e, '/districts/colombo')}
                  className="hover:text-white transition-colors"
                >
                  Colombo District
                </a>
              </li>
              <li>
                <a
                  href="/districts/gampaha"
                  onClick={(e) => handleLinkClick(e, '/districts/gampaha')}
                  className="hover:text-white transition-colors"
                >
                  Gampaha District
                </a>
              </li>
              <li>
                <a
                  href="/districts/galle"
                  onClick={(e) => handleLinkClick(e, '/districts/galle')}
                  className="hover:text-white transition-colors"
                >
                  Galle District
                </a>
              </li>
              <li>
                <a
                  href="/districts/kandy"
                  onClick={(e) => handleLinkClick(e, '/districts/kandy')}
                  className="hover:text-white transition-colors"
                >
                  Kandy District
                </a>
              </li>
              <li>
                <a
                  href="/districts"
                  onClick={(e) => handleLinkClick(e, '/districts')}
                  className="text-[#9FE3B8] font-semibold hover:text-white transition-colors"
                >
                  Browse All 25 Districts
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#A3B8AD]">
              <li>
                <a
                  href="/developments"
                  onClick={(e) => handleLinkClick(e, '/developments')}
                  className="hover:text-white transition-colors"
                >
                  New Developments
                </a>
              </li>
              <li>
                <a
                  href="/wanted-properties"
                  onClick={(e) => handleLinkClick(e, '/wanted-properties')}
                  className="hover:text-white transition-colors"
                >
                  Wanted Properties
                </a>
              </li>
              <li>
                <a
                  href="/saved"
                  onClick={(e) => handleLinkClick(e, '/saved')}
                  className="hover:text-white transition-colors"
                >
                  Saved Properties
                </a>
              </li>
              <li>
                <a
                  href="/advertising-packages"
                  onClick={(e) => handleLinkClick(e, '/advertising-packages')}
                  className="hover:text-white transition-colors"
                >
                  Advertising Packages
                </a>
              </li>
              <li>
                <a
                  href="/list-property"
                  onClick={(e) => handleLinkClick(e, '/list-property')}
                  className="text-[#9FE3B8] hover:text-white font-semibold transition-colors"
                >
                  Post Your Property Free
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A3B8AD]">
          <p>© {new Date().getFullYear()} LankaProperty.lk. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="hover:text-white transition-colors">
              About Us
            </a>
            <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:text-white transition-colors">
              Contact Us
            </a>
            <a href="/privacy-policy" onClick={(e) => handleLinkClick(e, '/privacy-policy')} className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms')} className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../hooks/useRouter';

type LegalPageType = 'about' | 'contact' | 'privacy-policy' | 'terms';

interface LegalInfoPageProps {
  page: LegalPageType;
}

export function LegalInfoPage({ page }: LegalInfoPageProps) {
  const { navigate } = useRouter();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  const meta: Record<LegalPageType, { title: string; description: string; heading: string }> = {
    about: {
      title: 'About LankaProperty.lk | Sri Lanka Real Estate Marketplace',
      description: 'Learn about LankaProperty.lk — Sri Lanka’s trusted property marketplace covering land, houses, villas, apartments, hotels, and commercial listings across all 25 districts.',
      heading: 'About LankaProperty.lk',
    },
    contact: {
      title: 'Contact LankaProperty.lk | Colombo, Sri Lanka',
      description: 'Contact the LankaProperty.lk team in Colombo, Sri Lanka for property inquiries, listing support, and advertising packages.',
      heading: 'Contact LankaProperty.lk',
    },
    'privacy-policy': {
      title: 'Privacy Policy | LankaProperty.lk',
      description: 'Privacy Policy for LankaProperty.lk, including how we handle user data, Google Analytics, and Google AdSense cookies.',
      heading: 'Privacy Policy',
    },
    terms: {
      title: 'Terms of Service | LankaProperty.lk',
      description: 'Terms of Service governing the use of LankaProperty.lk for property buyers, sellers, landlords, and real estate agents in Sri Lanka.',
      heading: 'Terms of Service',
    },
  };

  const current = meta[page];

  return (
    <div className="bg-[#FAFBF9] min-h-screen text-[#18251E] py-12 sm:py-16">
      <SeoHead
        title={current.title}
        description={current.description}
        canonicalPath={`/${page}`}
      />

      <main className="max-w-4xl mx-auto px-5 md:px-8 space-y-8">
        <div className="bg-white border border-[#DDE5DF] rounded-[4px] p-6 sm:p-10 space-y-6">
          <div className="border-b border-[#DDE5DF] pb-5 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#176B45]">
              LankaProperty.lk · Sri Lanka
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#103D2C]">
              {current.heading}
            </h1>
            <p className="text-xs text-[#5F6B63]">Last updated: December 2026</p>
          </div>

          {page === 'about' && (
            <div className="space-y-4 text-sm leading-relaxed text-[#2F3E35]">
              <p>
                <strong>LankaProperty.lk</strong> is Sri Lanka’s dedicated real estate marketplace connecting property buyers, renters, investors, and Sri Lankan diaspora directly with verified property owners, developers, and licensed advisors across all 25 administrative districts.
              </p>
              <p>
                Whether you are searching for residential or commercial land in Colombo and Gampaha, luxury villas in Galle and Matara, hill-country estates in Kandy, Matale, and Nuwara Eliya, or new condominium developments, our platform provides transparent LKR pricing, clear land extents in perches and acres, and direct Call and WhatsApp contact.
              </p>
              <h2 className="text-lg font-bold text-[#103D2C] pt-2">Leadership &amp; Verification</h2>
              <p>
                Managed by{' '}
                <a
                  href="https://lk.linkedin.com/in/lalithranatunga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#103D2C] underline hover:text-[#176B45]"
                >
                  Mr. Lalith Ranatunga
                </a>{' '}
                (CEO &amp; Founder of LankaProperty) and our advisory team, every featured listing is reviewed for accurate location, extent, and contact verification before publication.
              </p>
            </div>
          )}

          {page === 'contact' && (
            <div className="space-y-5 text-sm leading-relaxed text-[#2F3E35]">
              <p>
                Have a question about a listed property, want to advertise your land or house, or need assistance with an institutional package? Reach our Colombo desk directly:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#FAFBF9] border border-[#DDE5DF] rounded-[3px] space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F6B63]">Direct Phone &amp; WhatsApp</span>
                  <p className="font-bold text-[#103D2C]">
                    <a href="tel:+94776104884" className="hover:underline">+94 77 610 4884</a>
                  </p>
                  <p className="text-xs text-[#5F6B63]">Mr. Lalith Ranatunga — CEO of LankaProperty</p>
                </div>
                <div className="p-4 bg-[#FAFBF9] border border-[#DDE5DF] rounded-[3px] space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F6B63]">Email Support</span>
                  <p className="font-bold text-[#103D2C]">
                    <a href="mailto:info@lankaproperty.lk" className="hover:underline">info@lankaproperty.lk</a>
                  </p>
                  <p className="text-xs text-[#5F6B63]">Colombo, Western Province, Sri Lanka</p>
                </div>
              </div>
            </div>
          )}

          {page === 'privacy-policy' && (
            <div className="space-y-4 text-sm leading-relaxed text-[#2F3E35]">
              <p>
                LankaProperty.lk respects your privacy and is committed to protecting personal information shared when browsing properties, submitting buyer inquiries, or posting listings.
              </p>
              <h2 className="text-base font-bold text-[#103D2C] pt-2">1. Information We Collect</h2>
              <p>
                When you submit a property inquiry or publish a listing, we collect the contact details you voluntarily provide (such as name, phone number, email address, and property details) strictly to connect buyers with property owners or authorized advisors.
              </p>
              <h2 className="text-base font-bold text-[#103D2C] pt-2">2. Google Analytics &amp; Advertising Cookies (Google AdSense)</h2>
              <p>
                LankaProperty.lk uses <strong>Google Analytics 4</strong> to understand aggregate site traffic and improve search performance. We also partner with <strong>Google AdSense</strong> and third-party vendors who use cookies to serve relevant advertisements based on a user’s prior visits to this website or other websites.
              </p>
              <p>
                Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to LankaProperty.lk and other sites on the Internet. Users may opt out of personalized advertising at any time by visiting{' '}
                <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-[#176B45] underline font-semibold">
                  Google Ads Settings
                </a>.
              </p>
              <h2 className="text-base font-bold text-[#103D2C] pt-2">3. Contact for Privacy Requests</h2>
              <p>
                To request deletion or correction of your listing or inquiry data, email{' '}
                <a href="mailto:info@lankaproperty.lk" className="text-[#176B45] underline font-semibold">info@lankaproperty.lk</a>.
              </p>
            </div>
          )}

          {page === 'terms' && (
            <div className="space-y-4 text-sm leading-relaxed text-[#2F3E35]">
              <p>
                By accessing or using <strong>LankaProperty.lk</strong>, you agree to these Terms of Service.
              </p>
              <h2 className="text-base font-bold text-[#103D2C] pt-2">1. Property Listings &amp; Accuracy</h2>
              <p>
                Property owners, brokers, and advertisers are responsible for ensuring all submitted pricing, land extents, deed status, and photographs are accurate and lawful. LankaProperty.lk reserves the right to edit, moderate, or remove duplicate, misleading, or expired listings.
              </p>
              <h2 className="text-base font-bold text-[#103D2C] pt-2">2. Independent Legal Verification</h2>
              <p>
                LankaProperty.lk operates as an online real estate marketplace. Buyers are advised to conduct independent title deed searches, survey plan checks, and legal due diligence through a qualified Sri Lankan notary public prior to completing any property transaction.
              </p>
              <h2 className="text-base font-bold text-[#103D2C] pt-2">3. Contact</h2>
              <p>
                Questions regarding these terms may be directed to{' '}
                <a href="mailto:info@lankaproperty.lk" className="text-[#176B45] underline font-semibold">info@lankaproperty.lk</a>.
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-[#DDE5DF] flex flex-wrap gap-4 text-xs font-semibold text-[#176B45]">
            <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:underline">About Us</a>
            <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:underline">Contact Us</a>
            <a href="/privacy-policy" onClick={(e) => handleLink(e, '/privacy-policy')} className="hover:underline">Privacy Policy</a>
            <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </main>
    </div>
  );
}

import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SocialLink } from '../data/profile';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onPlaceholderSocial: (social: SocialLink) => void;
}

export function Footer({ onNavigate, onPlaceholderSocial }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const renderIcon = (id: SocialLink['id']) => {
    switch (id) {
      case 'github':
        return <Github className="h-4 w-4" aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" aria-hidden="true" />;
      case 'email':
        return <Mail className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#060911]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-lg font-bold tracking-[0.06em] text-white"
            >
              {PROFILE.brand}
            </a>
            <p className="mt-1 text-sm text-slate-400">{PROFILE.designation}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-sm text-slate-400 hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {PROFILE.socials.map((social) =>
              social.isPlaceholder ? (
                <button
                  key={social.id}
                  type="button"
                  onClick={() => onPlaceholderSocial(social)}
                  aria-label={`${social.label} profile (editable placeholder)`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/[0.2] transition-colors"
                >
                  {renderIcon(social.id)}
                </button>
              ) : (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    social.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  aria-label={
                    social.id === 'email'
                      ? `Email ${PROFILE.fullName}`
                      : `${social.label} profile of ${PROFILE.fullName}`
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/[0.2] transition-colors"
                >
                  {renderIcon(social.id)}
                </a>
              )
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}

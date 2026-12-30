import Link from 'next/link';

import { site } from '@/content/site';

import { Button } from './ui/button';
import { Logo } from './ui/logo';

const contacts = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'GitHub', value: site.github.label, href: site.github.url },
];

const footerLinks = [
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '#contact' },
];

export function ContactFooter() {
  return (
    <footer className="on-teal bg-grey-50 text-white">
      <div
        aria-hidden="true"
        className="ink-drip -mb-1 -scale-y-100 [--drip-scale:0.8] [--drip-x:92%] md:[--drip-scale:0.9] md:[--drip-x:38%] xl:[--drip-scale:1] xl:[--drip-x:0%]"
      />
      <div className="relative bg-primary-500">
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="shell grid scroll-mt-28 gap-y-10 pt-6 md:grid-cols-[1fr_288px] md:gap-x-8 md:pt-7 xl:grid-cols-[1fr_456px]"
        >
          <div>
            <h2
              id="contact-title"
              className="type-h2 max-md:text-[min(28px,7.1vw)] xl:text-[40px]/[48px] xl:tracking-[-0.015em]"
            >
              Have a question
              <br />
              or an idea to talk about?
            </h2>
            <p className="type-body mt-3 mb-6 text-primary-100 md:text-[18px]/[28px]">
              Send me an email. I’d like to hear what you’re working on.
            </p>
            <Button href={`mailto:${site.email}`} variant="light">
              Email me
            </Button>
          </div>
          <dl className="xl:pt-1">
            {contacts.map(({ label, value, href }, index) => (
              <div
                key={label}
                className={
                  index === 0 ? 'border-b border-primary-400 pb-4 xl:pb-5' : 'pt-4 xl:pt-6'
                }
              >
                <dt className="text-sm text-primary-100">{label}</dt>
                <dd>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="type-h3 inline-block py-1 wrap-break-word decoration-1 underline-offset-4 hover:underline xl:text-2xl"
                  >
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="shell mt-9 pb-7 md:mt-16 xl:pb-10">
          <div className="grid gap-y-4 border-t border-primary-400 pt-7 md:grid-cols-[1fr_auto] md:gap-y-1 md:pt-8 xl:grid-cols-[auto_1fr_auto_auto] xl:items-center xl:pt-9">
            <div className="contents xl:flex xl:items-center xl:gap-5">
              <Logo onTeal />
              <p className="-mt-3 text-sm text-primary-100 md:order-3 md:mt-0">{site.tagline}</p>
            </div>
            <nav
              aria-label="Footer"
              className="flex gap-7 font-semibold md:order-2 md:self-center md:justify-end xl:col-start-3 xl:gap-8"
            >
              {footerLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="py-1.5 underline-offset-4 hover:underline md:py-0"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <p className="text-sm text-primary-100 md:order-4 md:text-right xl:ml-12">
              © {site.copyrightYear} {site.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

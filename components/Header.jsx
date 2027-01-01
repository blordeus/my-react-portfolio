import Image from 'next/image';
import Link from 'next/link';
import { navigation, site } from '@/content/site';

export default function Header() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:bg-cream focus:px-4 focus:py-3 focus:text-graphite"
      >
        Skip to content
      </a>

      <Link href="/" aria-label={`${site.name}, home`}>
        {/* The logo file is dark, so the filter turns it white. */}
        <Image src="/logo.svg" alt="" width={56} height={56} className="-ml-3 brightness-0 invert" priority />
      </Link>

      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-5 sm:gap-x-8">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="inline-block py-2 underline-offset-8 hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

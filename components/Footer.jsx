import { site, socialLinks } from '@/content/site';

export default function Footer() {
  return (
    <footer className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-olive py-8">
        <ul className="flex flex-wrap gap-x-6">
          {socialLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="text-link inline-block py-2">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-olive-light">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}

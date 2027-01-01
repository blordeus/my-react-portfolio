import { name, socials } from "../../data/studio-content";
import StudioImage from "./StudioImage";

export default function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-inner">
      <a href="#top" className="brand footer-brand"><StudioImage src="/assets/logo.svg" alt="" width="36" height="36" /><strong>{name}</strong></a>
      <p>© 2027 {name}. All rights reserved.<br /><span>Built by {name}.</span></p>
      <div className="footer-social" aria-label="Social media">{socials.filter((s) => ["Instagram", "GitHub", "LinkedIn", "Twitter"].includes(s.label)).map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div>
    </div>
  </footer>;
}

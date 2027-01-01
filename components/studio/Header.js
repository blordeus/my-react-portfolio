import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { name } from "../../data/studio-content";
import Arrow from "./Arrow";
import StudioImage from "./StudioImage";
import StudioIcon from "./StudioIcon";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="shell header-inner">
      <a className="brand" href="#top" onClick={close} aria-label={name + ", home"}>
        <StudioImage src="/assets/logo.svg" alt="" width="42" height="42" />
        <strong>{name}</strong>
      </a>
      <nav id="site-navigation" aria-label="Main navigation" onKeyDown={(event) => { if (event.key === "Escape") close(); }} className={open ? "site-nav is-open" : "site-nav"}>
        <a href="#work" onClick={close}>Work</a>
        <a href="#services" onClick={close}>Services</a>
        <a href="#studio" onClick={close}>About</a>
        <a href="#contact" className="nav-contact" onClick={close}>Let&apos;s talk <Arrow diagonal /></a>
      </nav>
      <div className="header-controls">
        <ThemeToggle />
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"} <StudioIcon name={open ? "close" : "menu"} className="menu-symbol" />
        </button>
      </div>
    </div>
  </header>;
}

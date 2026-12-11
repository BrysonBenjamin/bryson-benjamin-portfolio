import { Mail } from "lucide-react";
import { useLocation } from "react-router-dom";
import { ThemeToggle } from "../brand/ThemeToggle";

const navItems = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#approach", label: "Approach" },
  { href: "/#about", label: "About" }
];

export function SiteHeader() {
  const { pathname } = useLocation();
  const homeHref = (href: string) => pathname === "/" ? href.slice(1) : href;
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-brand" href="/" aria-label="Bryson Benjamin home">
          <span>Bryson Benjamin</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={homeHref(item.href)} key={item.href} data-analytics={item.label === "Services" ? "services_click" : item.label === "Work" ? "work_click" : undefined} data-analytics-location="header">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-actions">
          <ThemeToggle />
          <a
            className="bb-button bb-button--sm bb-button--secondary site-actions__mail"
            href={homeHref("/#contact")}
            data-analytics="contact_intent"
            data-analytics-location="header"
          >
            <Mail size={16} aria-hidden="true" />
            Let’s talk
          </a>
        </div>
      </div>
    </header>
  );
}

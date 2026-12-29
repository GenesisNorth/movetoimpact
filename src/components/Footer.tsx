import { Link } from "@/components/Link";
import { nav, site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <p className="footer-line">{site.tagline}</p>
        <nav aria-label="Footer">
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <div className="footer-contact">
          {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}
          <a href={whatsappLink("Hello Move to Impact")} target="_blank" rel="noreferrer">WhatsApp 0705 698 1398</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram.url} target="_blank" rel="noreferrer">Instagram {site.instagram.handle}</a>
          <a href={site.youtube.url} target="_blank" rel="noreferrer">YouTube {site.youtube.handle}</a>
        </div>
      </div>
      <div className="wrap"><Logo mono className="footer-logo" /></div>
      <div className="wrap footer-end"><p>© {new Date().getFullYear()} Move to Impact™</p><p>Lagos, Nigeria</p></div>
    </footer>
  );
}

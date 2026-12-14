import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { app, nav, site } from "../content/site";
import { img } from "../utils/img";
import Btn from "./Btn";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (open) {
      html.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
    }
    return () => {
      html.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`hdr-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <div className="hdr">
        <Link to="/" className="hdr__brand" aria-label={`${site.brand} Home`}>
          <img
            src={img("/images/app-icon.png")}
            alt=""
            width={34}
            height={34}
            className="hdr__icon"
          />
          <span className="hdr__name">{site.brand}</span>
        </Link>

        <nav className="hdr__nav" aria-label="Main navigation">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `hdr__link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hdr__cta">
          <Btn href={app.url} variant="accent" size="sm">
            Download
          </Btn>
        </div>

        <button
          type="button"
          className="hdr__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="hdr-drawer" role="dialog" aria-label="Mobile menu">
          <nav className="hdr-drawer__nav">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `hdr-drawer__link ${isActive ? "is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="hdr-drawer__cta">
            <Btn href={app.url} variant="accent" size="md">
              Download on the App Store
            </Btn>
          </div>
        </div>
      )}
    </header>
  );
}

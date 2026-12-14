import { Link } from "react-router";
import { app, site } from "../content/site";
import { img } from "../utils/img";
import Btn from "./Btn";

export default function Footer() {
  return (
    <footer className="ftr-wrap">
      <div className="ftr">
        <div className="ftr__cta-bar">
          <div>
            <h2 className="ftr__cta-title">Download {site.brand} for iPhone.</h2>
            <p className="ftr__cta-sub">Letters, dated request timelines, and visit checklists in one app.</p>
          </div>
          <Btn href={app.url} variant="accent" size="md">
            Download on the App Store
          </Btn>
        </div>

        <div className="ftr__grid">
          <div className="ftr__brand-col">
            <Link to="/" className="ftr__brand">
              <img
                src={img("/images/app-icon.png")}
                alt=""
                width={36}
                height={36}
                className="ftr__icon"
              />
              <span>{site.brand}</span>
            </Link>
            <p className="ftr__desc">{site.description}</p>
            <a className="ftr__mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>

          <div className="ftr__col">
            <p className="ftr__col-title">App</p>
            <Link to="/" className="ftr__link">Home</Link>
            <Link to="/app" className="ftr__link">The App</Link>
            <Link to="/support" className="ftr__link">Support</Link>
          </div>

          <div className="ftr__col">
            <p className="ftr__col-title">Company</p>
            <Link to="/about" className="ftr__link">About</Link>
            <Link to="/contact" className="ftr__link">Contact</Link>
          </div>

          <div className="ftr__col">
            <p className="ftr__col-title">Legal</p>
            <Link to="/privacy" className="ftr__link">Privacy Policy</Link>
            <Link to="/terms" className="ftr__link">Terms of Use</Link>
          </div>
        </div>
      </div>

      <p className="ftr__copy">
        © {site.year} {site.brand}
      </p>
    </footer>
  );
}

import { Link } from "react-router";
import { aboutContent, site } from "../content/site";
import { img } from "../utils/img";

export default function About() {
  return (
    <div className="inner-page">
      <section className="about-wrap">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-copy">
              <h1 className="h1-inner">{aboutContent.heading}</h1>
              <p className="about-lead">{aboutContent.lead}</p>

              <div className="about-body">
                {aboutContent.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="about-direct">
                <p>
                  Direct email:{" "}
                  <a className="inline-link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>{" "}
                  or{" "}
                  <Link className="inline-link" to="/contact">
                    open the contact page
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="about-visual">
              <div className="about-stationery">
                <div className="about-stationery__top">
                  <img
                    src={img("/images/app-icon.png")}
                    alt=""
                    width={48}
                    height={48}
                    className="about-stationery__stamp"
                  />
                  <div>
                    <p className="about-stationery__brand">{site.brand}</p>
                    <p className="about-stationery__sub">Letters, timelines, and visit plans</p>
                  </div>
                </div>
                <div className="screen-shot about-phone">
                  <img
                    src={img("/images/screen-letters.webp")}
                    alt="Getting Out Letters screen"
                    width={840}
                    height={1825}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

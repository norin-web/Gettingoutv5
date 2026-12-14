import { useState } from "react";
import { Check } from "lucide-react";
import { app, appPageSections } from "../content/site";
import { img } from "../utils/img";
import Btn from "../components/Btn";

export default function OurApp() {
  const [activeId, setActiveId] = useState<string>(appPageSections[0].id);
  const current = appPageSections.find((s) => s.id === activeId) ?? appPageSections[0];

  return (
    <div className="inner-page">
      <section className="inner-head">
        <div className="wrap">
          <div className="inner-head__box">
            <h1 className="h1-inner">Inside Getting Out</h1>
            <p className="sub inner-head__sub">
              Explore every part of Getting Out on iPhone.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap">
          <div className="filter-pills filter-pills--quad" role="tablist" aria-label="App feature sections">
            {appPageSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={sec.id === current.id}
                className={`filter-pill ${sec.id === current.id ? "is-active" : ""}`}
                onClick={() => setActiveId(sec.id)}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="app-panel" role="tabpanel">
            <div className="app-panel__copy">
              <h2 className="h2">{current.title}</h2>
              <p className="sub">{current.summary}</p>
              <ul className="app-points">
                {current.points.map((pt) => (
                  <li key={pt}>
                    <span className="app-points__icon" aria-hidden="true">
                      <Check size={16} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="app-panel__cta">
                <Btn href={app.url} variant="accent" size="md">
                  Download on the App Store
                </Btn>
              </div>
            </div>

            <div className="app-panel__screens">
              {current.screens.map((sc) => (
                <div className="screen-shot app-screen" key={sc.src}>
                  <img
                    src={img(sc.src)}
                    alt={sc.alt}
                    width={840}
                    height={1825}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="app-extras">
            <div className="bcard bcard--col">
              <div className="bcard__copy">
                <h3 className="h3">Illustrated postage stamps</h3>
                <p>Select a stamp from the picker when writing a letter or postcard.</p>
              </div>
              <div className="bcard__media bcard__media--col">
                <div className="screen-shot screen-shot--col screen-shot--bottom">
                  <img
                    src={img("/images/screen-stamps.webp")}
                    alt="Stamp picker sheet"
                    width={840}
                    height={1825}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="bcard bcard--col">
              <div className="bcard__copy">
                <h3 className="h3">Flip-over postcards</h3>
                <p>Add a photo to the front and tap to turn the postcard over to read the note on the back.</p>
              </div>
              <div className="bcard__media bcard__media--col">
                <div className="screen-shot screen-shot--col">
                  <img
                    src={img("/images/screen-postcard.webp")}
                    alt="Postcard view with tap to turn over"
                    width={840}
                    height={1825}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="bcard bcard--col">
              <div className="bcard__copy">
                <h3 className="h3">Share status with family</h3>
                <p>Send a clear update on when a request was submitted, choosing whether to include the ID number.</p>
              </div>
              <div className="bcard__media bcard__media--col">
                <div className="screen-shot screen-shot--col screen-shot--bottom">
                  <img
                    src={img("/images/screen-share.webp")}
                    alt="Share request update sheet"
                    width={840}
                    height={1825}
                    loading="lazy"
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

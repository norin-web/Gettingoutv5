import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  app,
  bento,
  deepSplits,
  downloadBand,
  faq,
  hero,
  momentItems,
  showcaseTabs,
  site,
} from "../content/site";
import { img } from "../utils/img";
import Btn from "../components/Btn";

export default function Home() {
  const [momentIdx, setMomentIdx] = useState(0);
  const [tabIdx, setTabIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<string | null>(faq[0].id);

  const activeMoment = momentItems[momentIdx];
  const activeTab = showcaseTabs[tabIdx];

  return (
    <div className="home">
      {/* S01 Hero */}
      <section className="hero-wrap">
        <div className="hero-card">
          <div className="hero-top">
            <h1 className="hero-h1">{hero.headline}</h1>
            <p className="hero-lead">{hero.lead}</p>
            <div className="hero-actions">
              <Btn href={app.url} variant="accent" size="md">
                {hero.ctaPrimary}
              </Btn>
              <Link to="/app" className="hero-link">
                <span>{hero.ctaSecondary}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hero-stage">
            {hero.screens.map((screen, idx) => (
              <div
                key={screen.src}
                className={`screen-shot hero-phone ${idx === 1 ? "hero-phone--center" : "hero-phone--side"}`}
              >
                <img
                  src={img(screen.src)}
                  alt={screen.alt}
                  width={840}
                  height={1825}
                  loading={idx === 1 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S02 Bento Showcase */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head sec-head--center">
            <h2 className="h2">{bento.heading}</h2>
            <p className="sub">{bento.lead}</p>
          </div>

          <div className="bento-top">
            <div className="bcard bcard--tall">
              <div className="bcard__copy">
                <h3 className="h3">{bento.tall.title}</h3>
                <p>{bento.tall.body}</p>
              </div>
              <div className="bcard__media bcard__media--tall">
                <div className="screen-shot screen-shot--crop">
                  <img
                    src={img(bento.tall.src)}
                    alt={bento.tall.alt}
                    width={840}
                    height={1825}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="bento-stack">
              <div className="bcard bcard--split">
                <div className="bcard__copy">
                  <h3 className="h3">{bento.sideTop.title}</h3>
                  <p>{bento.sideTop.body}</p>
                </div>
                <div className="bcard__media bcard__media--side">
                  <div className="screen-shot screen-shot--side">
                    <img
                      src={img(bento.sideTop.src)}
                      alt={bento.sideTop.alt}
                      width={840}
                      height={1825}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="bcard bcard--split">
                <div className="bcard__copy">
                  <h3 className="h3">{bento.sideBottom.title}</h3>
                  <p>{bento.sideBottom.body}</p>
                </div>
                <div className="bcard__media bcard__media--side">
                  <div className="screen-shot screen-shot--side screen-shot--bottom">
                    <img
                      src={img(bento.sideBottom.src)}
                      alt={bento.sideBottom.alt}
                      width={840}
                      height={1825}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bento-row">
            {bento.row.map((item) => (
              <div className="bcard bcard--col" key={item.title}>
                <div className="bcard__copy">
                  <h3 className="h3">{item.title}</h3>
                  <p>{item.body}</p>
                </div>
                <div className="bcard__media bcard__media--col">
                  <div className="screen-shot screen-shot--col">
                    <img
                      src={img(item.src)}
                      alt={item.alt}
                      width={840}
                      height={1825}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S03 Interactive List + Screen Preview */}
      <section className="sec">
        <div className="wrap">
          <div className="moment-grid">
            <div className="moment-left">
              <h2 className="h2" id="moment-heading">
                Built around the wait.
              </h2>

              <div className="moment-list" role="tablist" aria-labelledby="moment-heading">
                {momentItems.map((item, idx) => {
                  const active = idx === momentIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`moment-item ${active ? "is-active" : ""}`}
                      onClick={() => setMomentIdx(idx)}
                    >
                      <span className="moment-item__title">{item.title}</span>
                      {active && <span className="moment-item__body">{item.body}</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="moment-stage" role="tabpanel">
              <div className="screen-shot moment-phone">
                <img
                  key={activeMoment.src}
                  src={img(activeMoment.src)}
                  alt={activeMoment.alt}
                  width={840}
                  height={1825}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S04 Dark Rounded Tabbed Feature Showcase */}
      <section className="dark-band-wrap">
        <div className="dark-band">
          <div className="wrap">
            <div className="sec-head sec-head--center">
              <h2 className="h2 h2--light" id="showcase-heading">
                See every part of the app.
              </h2>
              <p className="sub sub--light">
                Switch between Contacts, Letters, Visits, and Facilities to see how each screen works.
              </p>
            </div>

            <div className="tab-pills" role="tablist" aria-labelledby="showcase-heading">
              {showcaseTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === tabIdx}
                  className={`tab-pill ${idx === tabIdx ? "is-active" : ""}`}
                  onClick={() => setTabIdx(idx)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="tab-stage" role="tabpanel">
              <div className="tab-card">
                <h3 className="tab-card__title">{activeTab.title}</h3>
                <p className="tab-card__body">{activeTab.body}</p>
                <div className="tab-card__cta">
                  <Btn href={app.url} variant="accent" size="md">
                    Download on the App Store
                  </Btn>
                </div>
              </div>

              <div className="tab-preview">
                <div className="screen-shot tab-phone">
                  <img
                    key={activeTab.src}
                    src={img(activeTab.src)}
                    alt={activeTab.alt}
                    width={840}
                    height={1825}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S05 Alternating Split Feature Rows */}
      <section className="sec">
        <div className="wrap splits">
          {deepSplits.map((row, idx) => (
            <div
              className={`split-row ${idx % 2 === 1 ? "split-row--rev" : ""}`}
              key={row.title}
            >
              <div className="split-row__copy">
                <h2 className="h2">{row.title}</h2>
                <p className="sub">{row.body}</p>
                <div className="split-row__cta">
                  <Btn to={row.to} variant="outline" size="md">
                    {row.cta}
                  </Btn>
                </div>
              </div>

              <div className="split-row__stage">
                <div className="screen-shot split-phone">
                  <img
                    src={img(row.src)}
                    alt={row.alt}
                    width={840}
                    height={1825}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* S06 Mobile App Download Split */}
      <section className="sec">
        <div className="wrap">
          <div className="dl-split">
            <div className="dl-split__visual">
              <div className="dl-split__backdrop" aria-hidden="true" />
              <div className="screen-shot screen-shot--full dl-split__phone">
                <img
                  src={img("/images/screen-letters.webp")}
                  alt="Getting Out Letters screen on iPhone"
                  width={840}
                  height={1825}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="dl-split__copy">
              <h2 className="h2">{downloadBand.heading}</h2>
              <p className="sub">{downloadBand.body}</p>
              <div className="dl-split__actions">
                <Btn href={app.url} variant="accent" size="md">
                  {downloadBand.cta}
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S07 FAQ 2-Column Accordion */}
      <section className="sec sec--faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <h2 className="h2">Your questions answered.</h2>
              <p className="sub">
                Clear answers about connection requests, letter drafts, facility lookup, and visit checklists.
              </p>

              <div className="faq-help">
                <h3 className="h3">Still have questions?</h3>
                <p>
                  Reach out directly by email at{" "}
                  <a className="inline-link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>{" "}
                  or send a note through our contact page.
                </p>
                <div className="faq-help__cta">
                  <Btn to="/contact" variant="accent" size="sm">
                    Contact Support
                  </Btn>
                </div>
              </div>
            </div>

            <div className="faq-list">
              {faq.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.id}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown className="faq-chev" size={22} aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="faq-panel">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

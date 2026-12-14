import { useState } from "react";
import { Link } from "react-router";
import { faq, site, type FaqItem } from "../content/site";
import Btn from "../components/Btn";

const topics: Array<"All" | FaqItem["topic"]> = ["All", "Requests", "Letters", "Visits", "Data"];

export default function Support() {
  const [topic, setTopic] = useState<"All" | FaqItem["topic"]>("All");
  const [selectedId, setSelectedId] = useState<string>(faq[0].id);

  const visible = topic === "All" ? faq : faq.filter((item) => item.topic === topic);
  const current = visible.find((item) => item.id === selectedId) ?? visible[0];

  return (
    <div className="inner-page">
      <section className="inner-head">
        <div className="wrap">
          <div className="inner-head__box">
            <h1 className="h1-inner">Support</h1>
            <p className="sub inner-head__sub">
              Answers about requests, letters, visits, and data in {site.brand}.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap">
          <div className="filter-pills" role="tablist" aria-label="Filter support topics">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={topic === t}
                className={`filter-pill ${topic === t ? "is-active" : ""}`}
                onClick={() => {
                  setTopic(t);
                  const first = (t === "All" ? faq : faq.filter((i) => i.topic === t))[0];
                  if (first) setSelectedId(first.id);
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="help-desk" role="tabpanel">
            <div className="help-list" aria-label="Support questions">
              {visible.map((item) => {
                const active = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`help-q ${active ? "is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => setSelectedId(item.id)}
                  >
                    <span className="help-q__topic">{item.topic}</span>
                    <span className="help-q__text">{item.q}</span>
                  </button>
                );
              })}
            </div>

            <div className="help-answer">
              <p className="help-answer__topic">{current.topic}</p>
              <h2 className="help-answer__title">{current.q}</h2>
              <p className="help-answer__body">{current.a}</p>

              <div className="help-answer__foot">
                <p>
                  Still need help? Write directly to{" "}
                  <a className="inline-link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>{" "}
                  or{" "}
                  <Link className="inline-link" to="/contact">
                    compose a note
                  </Link>
                  .
                </p>
                <Btn to="/contact" variant="accent" size="sm">
                  Contact Support
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

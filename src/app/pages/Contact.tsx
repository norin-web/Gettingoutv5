import MailForm from "../components/MailForm";
import { site } from "../content/site";
import { img } from "../utils/img";

export default function Contact() {
  return (
    <div className="inner-page">
      <section className="inner-head">
        <div className="wrap wrap--narrow">
          <h1 className="h1-inner">Contact</h1>
          <p className="sub inner-head__sub">
            Write a note about {site.brand} or email{" "}
            <a className="inline-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap wrap--narrow">
          <div className="letter-card">
            <div className="letter-card__head">
              <div>
                <p className="letter-card__to">To {site.brand} Support</p>
                <a className="inline-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
              <img
                src={img("/images/app-icon.png")}
                alt=""
                width={52}
                height={52}
                className="letter-card__stamp"
              />
            </div>

            <MailForm
              subject={`${site.brand} Support`}
              submit="Compose email"
              fields={[
                {
                  name: "topic",
                  label: "Topic",
                  chips: ["Connection requests", "Letters and postcards", "Visit planner", "General question"],
                },
                { name: "name", label: "Your name", required: true, auto: "name", placeholder: "Your name" },
                { name: "email", label: "Your email", type: "email", required: true, auto: "email", placeholder: "you@example.com" },
                { name: "message", label: "Message", textarea: true, required: true, placeholder: "Write your question or feedback here" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

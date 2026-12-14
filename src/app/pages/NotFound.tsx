import Btn from "../components/Btn";

export default function NotFound() {
  return (
    <div className="inner-page">
      <section className="about-wrap">
        <div className="wrap wrap--narrow">
          <h1 className="h1-inner">Page not found</h1>
          <p className="about-lead">The page you are looking for does not exist or has moved.</p>
          <div style={{ marginTop: 28 }}>
            <Btn to="/" variant="accent" size="md">
              Back to Home
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
}

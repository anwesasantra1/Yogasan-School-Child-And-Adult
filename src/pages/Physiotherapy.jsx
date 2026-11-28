
import "../index.css";

function Physiotherapy() {
  return (
    <main>
      <section className="section">
        <p className="section-label">OUR SERVICES</p>

        <h1>Physiotherapy</h1>

        <p className="section-description">
          Supporting better movement, physical fitness and
          overall well-being through physiotherapy.
        </p>

        <div className="service-grid">
          <article className="service-card">
            <div className="service-icon">🌿</div>
            <h2>Physical Well-being</h2>
            <p>
              Care focused on supporting comfortable movement
              and everyday physical activities.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">💪</div>
            <h2>Movement and Mobility</h2>
            <p>
              Guided support to improve movement, flexibility
              and physical function.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">🧘</div>
            <h2>Personal Guidance</h2>
            <p>
              Guidance based on individual needs and
              physical well-being goals.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Physiotherapy;

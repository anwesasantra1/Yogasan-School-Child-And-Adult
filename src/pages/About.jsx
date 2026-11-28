
import "../index.css";

function About() {
  return (
    <main>
      <section className="about section">
        <p className="section-label">OUR PHILOSOPHY</p>

        <h2>Welcome to Yogasan School Child And Adult</h2>

        <p className="section-description">
          We believe in nurturing a healthy body and peaceful
          mind through yoga education and physiotherapy
          services for children and adults.
        </p>
      </section>

      <section className="owner-section">
        <p className="section-label">MEET OUR FOUNDER</p>

        <div className="owner-card">
          <div className="owner-photo">
            <img
              src="/images/owner.jpeg"
              alt="Nripen Chandra Malik"
            />
          </div>

          <div className="owner-details">
            <h2>Nripen Chandra Malik</h2>
            <p className="owner-role">Founder</p>

            <p>Diploma (Yoga & Physiotherapy),B.A in Physical Education ,B.A(Hons) in Political Science</p>
            <p>M.A(Double) in Political Science & Yoga </p>

            <h3>Yoga and Physiotherapy</h3>

            <p className="owner-description">
              Dedicated to yoga education and physical
              well-being for children and adults.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;

function Registration() {
  return (
    <main className="section">
      <p className="section-label">JOIN OUR CENTRE</p>
      <h1>Student Registration</h1>
      <p>
        Interested in joining our yoga classes?
        Contact us to know about admission and available batches.
      </p>

      <div className="contact-actions">
        <a href="tel:+918583982572" className="contact-button">
          Call for Registration
        </a>

        <a
          href="https://wa.me/918583982572"
          target="_blank"
          rel="noreferrer"
          className="contact-button whatsapp-button"
        >
          Register through WhatsApp
        </a>
      </div>
    </main>
  );
}

export default Registration;
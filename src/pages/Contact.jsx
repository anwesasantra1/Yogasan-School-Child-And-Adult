function Contact({ language }) {
  const bengali = language === "bn";

  return (
    <main className="contact-page">
      <section className="contact section" id="contact">
        <p className="section-label">{bengali ? "যোগাযোগ" : "GET IN TOUCH"}</p>
        <h1>{bengali ? "সুস্থতার যাত্রা শুরু করুন" : "Begin Your Wellness Journey"}</h1>
        <p>{bengali ? "নাজানিতলা,নান্দা,সিঙ্গুর,হুগলি,পশ্চিমবঙ্গ,ভারতবর্ষ ৭১২১২৪" : "Najanitala, Nanda, West Bengal,India 712124"}</p>

        <div className="class-hours">
          <h3>{bengali ? "ক্লাসের সময়" : "Class Hours"}</h3>
          <p>{bengali ? "সোমবার থেকে শনিবার · সকাল ৬টা–৭টা এবং সন্ধ্যা ৭টা–রাত ৯টা" : "Monday to Saturday · 6:00–7:00 AM and 7:00–9:00 PM"}</p>
        </div>

        <div className="map-embed">
          <iframe
            title="Yoga School Child & Adult location map"
            src="https://maps.google.com/maps?q=Yoga%20School%20Child%20%26%20Adult%2C%20Najanitala%2C%20Nanda%2C%20West%20Bengal%20712124&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="contact-actions">
          <a href="tel:+918583982572" className="contact-button">
            📞 {bengali ? "ফোন করুন" : "Call us"}: +91 85839 82572
          </a>
          <a href="https://wa.me/918583982572" target="_blank" rel="noreferrer" className="contact-button whatsapp-button">
            💬 {bengali ? "হোয়াটসঅ্যাপে মেসেজ করুন" : "Message us on WhatsApp"}
          </a>
          <a href="https://www.facebook.com/share/1Hedz36vya/" target="_blank" rel="noreferrer" className="contact-button">
            ⓕ {bengali ? "ফেসবুকে আমাদের দেখুন" : "Visit us on Facebook"}
          </a>
        </div>
      </section>
    </main>
  );
}

export default Contact;

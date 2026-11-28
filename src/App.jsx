
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import YogaClasses from "./pages/YogaClasses";
import Registration from "./pages/Registration";
import About from "./pages/About";
import Physiotherapy from "./pages/Physiotherapy";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import "./index.css";

function App() {
  const location = useLocation();
   const [language, setLanguage] = useState(() => localStorage.getItem("site-language") || "en");


  const content = {
    en: {
      home: "Home",
      about: "About Us",
      yoga: "Yoga Classes",
      physio: "Physiotherapy",
      contact: "Contact",
      gallery: "Gallery",
      registration: "Registration",
      tagline: "A healthier life begins with you",
      heading: "Find Your Balance. Discover Your Wellness.",
      description:
        "Welcome to a peaceful space dedicated to yoga, fitness and physical well-being. Begin your journey towards a healthier lifestyle with us.",
      button: "Explore Our Services",
      aboutTitle: "Welcome to Gurukul Yogashram",
      aboutText:
        "We believe in nurturing a healthy body and peaceful mind through yoga education and physiotherapy services for children and adults.",
      yogaTitle: "Yoga Education",
      yogaText:
        "Discover the benefits of yoga through guided practice, movement and mindful breathing.",
      physioTitle: "Physiotherapy",
      physioText:
        "Explore physiotherapy services designed to support movement, mobility and physical well-being.",
      contactTitle: "Begin Your Wellness Journey",
      address: "Najanitala, Nanda, West Bengal,India, 712124",
      callUs: "Call us",
      whatsapp: "Message us on WhatsApp",
      classHoursTitle: "Class Hours",
      classHours: "Monday to Saturday · 6:00–7:00 AM and 7:00–9:00 PM"
    },
    bn: {
      home: "হোম",
      about: "আমাদের সম্পর্কে",
      yoga: "যোগব্যায়াম",
      physio: "ফিজিওথেরাপি",
      contact: "যোগাযোগ",
      gallery: "ছবির গ্যালারি",
      registration: "নিবন্ধন",
      tagline: "সুস্থ জীবনের শুরু আপনার থেকেই",
      heading: "শরীর ও মনের ভারসাম্য খুঁজে পান সুস্থতার পথে।",
      description:
        "যোগব্যায়াম, ফিটনেস এবং শারীরিক সুস্থতার জন্য একটি শান্তিপূর্ণ পরিবেশ। সুস্থ জীবনের পথে আমাদের সঙ্গে চলুন।",
      button: "আমাদের পরিষেবাগুলি দেখুন",
      aboutTitle: "গুরুকুল যোগাশ্রমে স্বাগতম",
      aboutText:
        "যোগশিক্ষা ও ফিজিওথেরাপির মাধ্যমে শিশু ও প্রাপ্তবয়স্কদের সুস্থ শরীর এবং শান্ত মন গড়ে তোলাই আমাদের লক্ষ্য।",
      yogaTitle: "যোগশিক্ষা",
      yogaText:
        "নিয়মিত অনুশীলন এবং শ্বাস-প্রশ্বাসের মাধ্যমে যোগব্যায়ামের উপকারিতা জানুন।",
      physioTitle: "ফিজিওথেরাপি",
      physioText:
        "শারীরিক চলাফেরা ও সুস্থতাকে সহায়তা করার জন্য ফিজিওথেরাপি পরিষেবা।",
      contactTitle: "সুস্থতার যাত্রা শুরু করুন",
      address: "নাজানিতলা,নান্দা,সিঙ্গুর,হুগলি,ভারতবর্ষ,৭১২১২৪",
      callUs: "ফোন করুন",
      whatsapp: "হোয়াটসঅ্যাপে মেসেজ করুন",
      classHoursTitle: "ক্লাসের সময়",
      classHours: "সোমবার থেকে শনিবার · সকাল ৬টা–৭টা এবং সন্ধ্যা ৭টা–রাত ৯টা"
    }
  };

  const t = content[language];

  return (
    <div>
      <header className="navbar">
       
<Link to="/" className="brand">
  <img
    src="/images/logo.jpeg"
    alt="Yogasan School Child And Adult Logo"
    className="brand-logo"
  />
  <span>Yogasan School Child And Adult</span>
</Link>


        <nav>
  <Link to="/#home">{t.home}</Link>
  <Link to="/about">{t.about}</Link>
  <Link to="/classes">{t.yoga}</Link>
  <Link to="/physiotherapy">{t.physio}</Link>
   <Link to="/gallery">{t.gallery}</Link>
  <Link to="/contact">{t.contact}</Link>
  <Link to="/registration">{t.registration}</Link>
</nav>

        <button
          className="language-button"
          onClick={() => setLanguage(language === "en" ? "bn" : "en")}
        >
          {language === "en" ? "বাংলা" : "English"}
        </button>
      </header>
     {location.pathname === "/about" ? (
  <About language={language} />
) : location.pathname === "/physiotherapy" ? (
  <Physiotherapy language={language} />
) : location.pathname === "/classes" ? (
 <YogaClasses language={language} />
) : location.pathname === "/registration" ? (
  <Registration language={language} />
) : location.pathname === "/gallery" ? (
 <Gallery language={language} />
) : location.pathname === "/contact" ? (
  <Contact language={language} />
) : (

      <main>
        <section className="hero" id="home">
  <div className="hero-content">
    <p className="hero-label">WELCOME TO GURUKUL YOGASHRAM</p>

    <h1>
      Find Your Balance,
      <span> Live a Healthier Life.</span>
    </h1>
    

    <p className="hero-description">
      Yogasan School Child & Adult — nurturing healthy bodies,
      peaceful minds and balanced lives through yoga and physiotherapy.
    </p>

    <div className="hero-buttons">
      <a href="#services" className="primary-button">
        Explore Our Services
      </a>

      <a href="#contact" className="secondary-button">
        Contact Us
      </a>
    </div>
  </div>

 <div className="hero-visual">
  <img
    src="/images/logo.jpeg"
    alt="Yogasan School Child And Adult"
    className="hero-logo"
  />
</div>
</section>
<section className="registration-banner">
  <p>
    The Registration Number Allotted By The Government Is-
  </p>
  <p>
    S0059968 Under W.B. Societies Registration Act XXVI Of 1961.
  </p>
  <p>
    Diploma / Competition / Certificate Examination System
    In The Field Of Yoga Is Certified.
  </p>
</section>

        <section className="about section" id="about">
          <p className="section-label">OUR PHILOSOPHY</p>
          <h2>{t.aboutTitle}</h2>
          <p className="section-description">{t.aboutText}</p>
        </section>

        <section className="services" id="services">
          <p className="section-label">WHAT WE OFFER</p>
          <h2>Our Services</h2>

          <div className="service-grid">
            <article className="service-card" id="yoga">
              <div className="service-icon">🧘</div>
              <h3>{t.yogaTitle}</h3>
              <p>{t.yogaText}</p>
            </article>

            <article className="service-card" id="physio">
              <div className="service-icon">🌱</div>
              <h3>{t.physioTitle}</h3>
              <p>{t.physioText}</p>
            </article>
          </div>
        </section>
        <section className="gallery section" id="gallery">
  <p className="section-label">OUR MOMENTS</p>
  <h2>Glimpses of Our Yogashram</h2>
  <p className="gallery-description">
    A glimpse of our yoga sessions, activities and wellness journey.
  </p>

  <div className="gallery-grid">
    {[
      "yoga1.jpeg",
      "yoga2.jpeg",
      "yoga3.jpeg",
      "yoga4.jpeg",
      "yoga5.jpeg",
      "yoga6.jpeg",
      "yoga7.jpeg",
      "yoga8.jpeg",
      "yoga9.jpeg",
    ].map((photo, index) => (
      <div className="gallery-item" key={photo}>
        <img
          src={`/images/gallery/${photo}`}
          alt={`Yogashram activity ${index + 1}`}
        />
      </div>
    ))}
  </div>
</section>

        <section className="contact section" id="contact">
  <p className="section-label">GET IN TOUCH</p>
  <h2>{t.contactTitle}</h2>

  <p>{t.address}</p>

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

  <div className="class-hours">
    <h3>{t.classHoursTitle}</h3>
    <p>{t.classHours}</p>
  </div>

  <div className="contact-actions">
    <a href="tel:+918583982572" className="contact-button">
      📞 {t.callUs}: +91 85839 82572
    </a>

    <a
      href="https://wa.me/918583982572"
      target="_blank"
      rel="noreferrer"
      className="contact-button whatsapp-button"
    >
      💬 {t.whatsapp}
    </a>

   
  </div>
</section>

<section className="owner-section">
  <p className="section-label">MEET OUR FOUNDER</p>

  <div className="owner-card">
    <div className="owner-photo">
  <img src="/images/owner.jpeg" alt="Nripen Chandra Malik" />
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

      <div className="social-links">
         <a href="https://www.facebook.com/share/1Hedz36vya/" target="_blank" rel="noreferrer" aria-label="Facebook">
          Facebook
        </a>
      </div>
    </div>
  </div>
</section>

            </main>
)}

      <footer>
        © {new Date().getFullYear()} Yogasan School Child And Adult. All rights reserved.
      </footer>
    </div>
  );
}

export default App;

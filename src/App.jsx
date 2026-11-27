
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Activity,
  HeartPulse,
  Bone,
  Brain,
  Baby,
  PersonStanding,
  Menu,
  Phone,
  Camera,
  MessageCircle,
  CheckCircle2,
  Stethoscope
} from "lucide-react";
import { useState } from "react";
import doctorHero from "./assets/doctor-hero.jpeg";
import "./App.css";

const services = [
  {
    icon: Bone,
    number: "01",
    title: "Orthopaedic Physiotherapy",
    description:
      "Specialized rehabilitation for joint pain, sports injuries, fractures and post-surgical recovery."
  },
  {
    icon: Brain,
    number: "02",
    title: "Neurological Physiotherapy",
    description:
      "Personalized rehabilitation support for stroke recovery and neurological conditions."
  },
  {
    icon: HeartPulse,
    number: "03",
    title: "Cardiopulmonary Physiotherapy",
    description:
      "Therapeutic support to improve breathing, endurance and cardiovascular function."
  },
  {
    icon: Baby,
    number: "04",
    title: "Pediatric Physiotherapy",
    description:
      "Specialized physiotherapy support for children's developmental and movement needs."
  },
  {
    icon: PersonStanding,
    number: "05",
    title: "Geriatric Physiotherapy",
    description:
      "Helping older adults improve mobility, balance and everyday functional independence."
  }
];

const benefits = [
  "Personalized treatment approach",
  "Pain management and mobility improvement",
  "Post-surgical rehabilitation support",
  "Injury prevention and recovery",
  "Home physiotherapy services",
  "Patient-focused rehabilitation"
];

const experience = [
  {
    hospital: "Kalyan Hospital",
    location: "Bageshwar",
    duration: "January 2021 – July 2021",
    current: false
  },
  {
    hospital: "The Pride Hospital",
    location: "Haldwani",
    duration: "July 2021 – March 2023",
    current: false
  },
  {
    hospital: "Neelkanth Hospital",
    location: "Haldwani",
    duration: "March 2023 – February 2024",
    current: false
  },
  {
    hospital: "Radiant Hospital",
    location: "Haldwani",
    duration: "February 2024 – Present",
    current: true
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsapp =
    "https://wa.me/918395072050?text=Hello%20Dr.%20Harshit%20Pant,%20I%20would%20like%20to%20enquire%20about%20physiotherapy.";

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <div className="brand-icon">
            <Activity size={25} />
          </div>
          <div>
            <h2>DR. HARSHIT PANT</h2>
            <span>PHYSIOTHERAPY & REHABILITATION</span>
          </div>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <Menu size={25} />
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#benefits" onClick={closeMenu}>Why Choose Me</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
        >
          Book Appointment <ArrowUpRight size={17} />
        </a>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">

            <motion.div
              className="hero-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="eyebrow">
                <span className="eyebrow-dot"></span>
                YOUR JOURNEY TO BETTER MOVEMENT
              </div>

              <h1>
                Restore Your
                <span> Movement.</span>
                <br />
                Rediscover
                <span> Life.</span>
              </h1>

              <p className="hero-description">
                Personalized physiotherapy and rehabilitation care
                focused on helping you move better, feel stronger
                and live a healthier life.
              </p>

              <div className="hero-credentials">
                <span>BPT</span>
                <span>MPT (Orthopaedics)</span>
                <span>5+ Years Experience</span>
              </div>

              <div className="hero-buttons">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="primary-btn"
                >
                  Book an Appointment <ArrowUpRight size={19} />
                </a>

                <a href="#about" className="secondary-btn">
                  Explore Profile <ArrowRight size={18} />
                </a>
              </div>

              <div className="hero-trust">
                <div className="trust-icon">
                  <CheckCircle2 size={21} />
                </div>
                <div>
                  <strong>Professional Physiotherapy Care</strong>
                  <span>
                    Personal attention. Patient-focused recovery.
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="hero-image-frame">
                <img
                  src={doctorHero}
                  alt="Dr. Harshit Pant - Physiotherapist"
                  className="doctor-hero-image"
                />

                <div className="image-label">
                  <div className="label-icon">
                    <Activity size={22} />
                  </div>
                  <div>
                    <strong>Expert Physiotherapy</strong>
                    <span>Care that moves you forward</span>
                  </div>
                </div>
              </div>

              <div className="floating-circle circle-one"></div>
              <div className="floating-circle circle-two"></div>
            </motion.div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <div className="scroll-line"></div>
            <span>01 / 05</span>
          </div>
        </section>

        {/* EXPERIENCE STRIP */}
        <section className="stats-section">
          <div className="stat-item">
            <h2>5+</h2>
            <p>Years of Experience</p>
          </div>

          <div className="stat-item">
            <h2>05</h2>
            <p>Areas of Specialization</p>
          </div>

          <div className="stat-item">
            <h2>BPT</h2>
            <p>Professional Qualification</p>
          </div>

          <div className="stat-item">
            <h2>MPT</h2>
            <p>Orthopaedics</p>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section section-padding" id="about">

          <div className="about-content">
            <div className="section-label">
              ABOUT THE PHYSIOTHERAPIST
            </div>

            <h2>
              Helping You Move
              <span> Without Limits.</span>
            </h2>

            <p>
              Dr. Harshit Pant (P.T.) is a qualified physiotherapist
              with a Bachelor of Physiotherapy and a Master of
              Physiotherapy in Orthopaedics.
            </p>

            <p>
              Practicing since 2021, he focuses on patient-centered
              physiotherapy and rehabilitation, helping individuals
              improve mobility, manage pain and regain functional
              independence.
            </p>

            {/* PROFESSIONAL EXPERIENCE */}
            <div className="professional-experience">
              <div className="experience-heading">
                <div className="experience-icon">
                  <Stethoscope size={24} />
                </div>

                <div>
                  <h3>Professional Experience</h3>
                  <p>Clinical Experience & Hospital Associations</p>
                </div>
              </div>

              <div className="experience-timeline">
                {experience.map((item, index) => (
                  <motion.div
                    className="experience-item"
                    key={item.hospital}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12
                    }}
                  >
                    <div className="timeline-dot"></div>

                    <div className="experience-item-content">
                      <div className="experience-item-top">
                        <h4>{item.hospital}</h4>

                        {item.current && (
                          <span className="current-badge">
                            Currently Working
                          </span>
                        )}
                      </div>

                      <p>
                        <span className="experience-location">
                          {item.location}
                        </span>
                          
                        <span className="experience-department">
                            {item.duration}
                        </span>
                            
                        {item.current && (
                          <span className="experience-department">
                            Department of Physiotherapy
                          </span>
                        )}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="qualification-box">
              <div className="qualification-icon">
                <Stethoscope size={23} />
              </div>

              <div>
                <strong>Dr. Harshit Pant (P.T.)</strong>
                <span>BPT | MPT (Orthopaedics)</span>
              </div>
            </div>

            <a href="#contact" className="text-link">
              Get in Touch <ArrowUpRight size={18} />
            </a>
          </div>

        </section>

        {/* SERVICES SECTION */}
        <section
          className="services-section section-padding"
          id="services"
        >
          <div className="section-heading">
            <div className="section-label">OUR EXPERTISE</div>

            <h2>
              Physiotherapy
              <span> Services</span>
            </h2>

            <p>
              Specialized rehabilitation approaches designed
              around individual needs and recovery goals.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  className="service-card"
                  key={service.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                >
                  <div className="service-top">
                    <div className="service-icon">
                      <Icon size={27} />
                    </div>
                    <span>{service.number}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a
                    href="#contact"
                    aria-label={`Enquire about ${service.title}`}
                  >
                    <ArrowUpRight size={21} />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* HOME PHYSIOTHERAPY SERVICE */}
        <section className="home-service section-padding">
          <div className="home-service-content">
            <div className="section-label light-label">
              PHYSIOTHERAPY AT YOUR HOME
            </div>

            <h2>
              Professional Care,
              <span> Right at Your Doorstep.</span>
            </h2>

            <p>
              Along with his clinical work at Radiant Hospital,
              Dr. Harshit Pant also provides personalized
              physiotherapy services at patients' homes.
              Receive rehabilitation support in the comfort
              of your home with a patient-focused approach.
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="home-service-btn"
            >
              Enquire for Home Visit <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="home-service-icon">
            <div>
              <Activity size={85} />
              <span>HOME PHYSIOTHERAPY</span>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section
          className="benefits-section section-padding"
          id="benefits"
        >
          <div className="benefits-heading">
            <div className="section-label">
              WHY PHYSIOTHERAPY
            </div>

            <h2>
              Small Steps.
              <span> Stronger Recovery.</span>
            </h2>

            <p>
              Physiotherapy can support better movement,
              strength and everyday functional abilities.
            </p>
          </div>

          <div className="benefits-list">
            {benefits.map((benefit, index) => (
              <div className="benefit-item" key={index}>
                <CheckCircle2 size={21} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="contact-section section-padding"
          id="contact"
        >
          <div className="contact-content">
            <div className="section-label light-label">
              LET'S CONNECT
            </div>

            <h2>
              Your Recovery
              <span> Starts Here.</span>
            </h2>

            <p>
              Have questions or want to enquire about physiotherapy
              or home therapy? Get in touch.
            </p>

            <div className="contact-details">
              <a href="tel:+918395072050">
                <Phone size={21} />
                +91 83950 72050
              </a>

              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={21} />
                WhatsApp Enquiry
              </a>

              <a
                href="https://www.instagram.com/revive.motion_with.drharshit/"
                target="_blank"
                rel="noreferrer"
              >
                <Camera size={21} />
                @revive.motion_with.drharshit
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-icon">
              <Activity size={33} />
            </div>

            <h3>Book Your Appointment</h3>

            <p>
              Connect directly to enquire about available
              physiotherapy services.
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="primary-btn full-btn"
            >
              Contact on WhatsApp <ArrowUpRight size={19} />
            </a>

            <a href="tel:+918395072050" className="call-link">
              Or call +91 83950 72050
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <div className="brand-icon">
            <Activity size={23} />
          </div>

          <div>
            <h2>DR. HARSHIT PANT</h2>
            <span>PHYSIOTHERAPY & REHABILITATION</span>
          </div>
        </a>

        <p>
          © {new Date().getFullYear()} Dr. Harshit Pant.
          All Rights Reserved.
        </p>

        <a href="#home" className="back-top">
          Back to Top ↑
        </a>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={25} />
      </a>

    </div>
  );
}

export default App;

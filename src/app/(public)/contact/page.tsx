import type { Metadata } from "next";
import { profileSettings } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact - Bergas Ardiansyah",
};

export default function ContactPage() {
  return (
    <main className="main" style={{ paddingTop: "120px" }}>
      <section id="contact" className="contact section">
        <div className="container section-title" data-aos="fade-up">
          <h2>
            <span className="text-gradient-cyan">Contact Me</span>
          </h2>
          <p className="text-light">
            Tertarik untuk berdiskusi? Mari terhubung dan berkolaborasi!
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-4 g-lg-5 justify-content-center">
            <div className="col-lg-5">
              <div
                className="contact-info-card glow-cyan"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h3>Contact Info</h3>
                <p>Interested with me? Let&apos;s Talk!</p>

                <div
                  className="info-item d-flex mb-4"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="icon-box me-4">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div className="content">
                    <h4>Domisili</h4>
                    <p>{profileSettings.location}</p>
                  </div>
                </div>

                <div
                  className="info-item d-flex mb-4"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <div className="icon-box me-4">
                    <i className="bi bi-whatsapp"></i>
                  </div>
                  <div className="content">
                    <h4>Kontak</h4>
                    <a
                      href={`https://wa.me/${profileSettings.whatsapp_number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-white"
                    >
                      {profileSettings.whatsapp_display}
                    </a>
                  </div>
                </div>

                <div
                  className="info-item d-flex"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <div className="icon-box me-4">
                    <i className="bi bi-envelope"></i>
                  </div>
                  <div className="content">
                    <h4>Email</h4>
                    <p>
                      <a
                        href={`mailto:${profileSettings.email}`}
                        className="text-decoration-none text-white"
                      >
                        {profileSettings.email}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div
                className="contact-info-card glow-purple"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <h3>Social Media</h3>
                <p>Connect with me on social media</p>

                <div className="social-links-list d-flex flex-column gap-3">
                  <a
                    href={profileSettings.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center text-decoration-none text-white"
                  >
                    <i className="bi bi-github fs-4 me-3"></i>{" "}
                    {profileSettings.github_username}
                  </a>
                  <a
                    href={profileSettings.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center text-decoration-none text-white"
                  >
                    <i className="bi bi-linkedin fs-4 me-3"></i>{" "}
                    {profileSettings.linkedin_display}
                  </a>
                  <a
                    href={profileSettings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center text-decoration-none text-white"
                  >
                    <i className="bi bi-instagram fs-4 me-3"></i>{" "}
                    {profileSettings.instagram_username}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

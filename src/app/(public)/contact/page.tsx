import type { Metadata } from "next";
import ContactForm from "@/modules/messages/components/ContactForm";
import { getProfileSettings } from "@/modules/profile/repository";
import "@/styles/contact.css";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfileSettings();
  return { title: `Contact - ${profile.full_name}` };
}

export default async function ContactPage() {
  const profile = await getProfileSettings();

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
                    <p>{profile.location}</p>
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
                      href={`https://wa.me/${profile.whatsapp_number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-white"
                    >
                      {profile.whatsapp_display}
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
                        href={`mailto:${profile.email}`}
                        className="text-decoration-none text-white"
                      >
                        {profile.email}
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
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center text-decoration-none text-white"
                  >
                    <i className="bi bi-github fs-4 me-3"></i>{" "}
                    {profile.github_username}
                  </a>
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center text-decoration-none text-white"
                  >
                    <i className="bi bi-linkedin fs-4 me-3"></i>{" "}
                    {profile.linkedin_display}
                  </a>
                  <a
                    href={profile.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center text-decoration-none text-white"
                  >
                    <i className="bi bi-instagram fs-4 me-3"></i>{" "}
                    {profile.instagram_username}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="row justify-content-center mt-2">
            <div className="col-lg-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

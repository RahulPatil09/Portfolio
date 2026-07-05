import React from "react";
import "./Contact.css";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <div className="contact-heading">
          <h4>Get In Touch</h4>
          <h2>Contact Me</h2>

          <p>
            I'm currently looking for Java Full Stack Developer
            opportunities. Feel free to reach out for internships,
            full-time roles, or collaborations.
          </p>
        </div>

        <div className="contact-content">

          {/* Left Side */}

          <div className="contact-info">

            <div className="info-card">
              <FaEnvelope className="icon" />

              <div>
                <h3>Email</h3>
                <p>rahulpatil6451@gmail.com</p>
              </div>
            </div>

            <div className="info-card">
              <FaPhoneAlt className="icon" />

              <div>
                <h3>Phone</h3>
                <p>+91 8669581825</p>
              </div>
            </div>

            <div className="info-card">
              <FaMapMarkerAlt className="icon" />

              <div>
                <h3>Location</h3>
                <p>Surat, Gujarat, India</p>
              </div>
            </div>

            <div className="social-links">

              <a
                href="https://github.com/RahulPatil09"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/rahulpatil6451/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div className="contact-form">

            <form>

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Your Email"
              />

              <input
                type="text"
                placeholder="Subject"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>

              <button type="submit">
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;
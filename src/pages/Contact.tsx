import React from "react";
import "../pages/contact.css"; 
import { useTranslation } from "react-i18next";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";

const FaInstagram = FaIcons.FaInstagram as unknown as React.ComponentType<any>;
const FaYoutube = FaIcons.FaYoutube as unknown as React.ComponentType<any>;
const FaLinkedin = FaIcons.FaLinkedin as unknown as React.ComponentType<any>;
const FaTiktok = FaIcons.FaTiktok as unknown as React.ComponentType<any>;
const FaTwitter = FaIcons.FaTwitter as unknown as React.ComponentType<any>;
const FaWhatsapp = FaIcons.FaWhatsapp as unknown as React.ComponentType<any>;
const MdEmail = MdIcons.MdEmail as unknown as React.ComponentType<any>;
const MdPhone = MdIcons.MdPhone as unknown as React.ComponentType<any>;

const socialLinks = [
  { href: "https://instagram.com", Icon: FaInstagram, color: "text-pink-400" },
  { href: "https://youtube.com", Icon: FaYoutube, color: "text-red-500" },
  { href: "https://linkedin.com", Icon: FaLinkedin, color: "text-blue-400" },
  { href: "https://tiktok.com", Icon: FaTiktok, color: "text-black" },
  { href: "https://twitter.com", Icon: FaTwitter, color: "text-sky-400" },
  { href: "https://wa.me/3612345678", Icon: FaWhatsapp, color: "text-green-400" },
  { href: "mailto:info@deinschuh.com", Icon: MdEmail, color: "text-yellow-300" },
  { href: "tel:+3612345678", Icon: MdPhone, color: "text-white" },
];

const Contact: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="contact">
      <div className="content">
        <h2>{t("contact.title")}</h2>
        <p>{t("contact.description")}</p>
      </div>

      <div className="container">
        <div
          className="fixed left-[350px] bottom-[80px] flex flex-col sm:flex-row gap-2 border-l sm:border-l-0 sm:border-t border-white/90 pl-4 pr-4 pt-5 pb-5 w-[90px] sm:w-auto backdrop-blur-sm rounded-3xl bg-white/10"
          style={{ boxShadow: "0 10px 15px rgba(255, 255, 255, 0.5)" }}
        >
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.Icon.name}
              className="relative group"
            >
              <link.Icon
                size={32}
                className={`${link.color} group-hover:scale-110`}
              />
              <span className="absolute top-[100%] left-1/2 -translate-x-1/2 w-12 h-2 bg-white/40 rounded-full blur-xl"></span>
            </a>
          ))}
        </div>

        {/* CONTACT INFO */}
        <div className="contactInfo">
          <div className="box">
            <div className="icon"><b></b><i className="fa-solid fa-location-dot"></i></div>
            <div className="text">
              <h3>{t("contact.address.title")}</h3>
              <p>{t("contact.address.text")}</p>
            </div>
          </div>

          <div className="box">
            <div className="icon"><b></b><i className="fa-solid fa-phone"></i></div>
            <div className="text">
              <h3>{t("contact.phone.title")}</h3>
              <p>{t("contact.phone.text")}</p>
            </div>
          </div>

          <div className="box">
            <div className="icon"><b></b><i className="fa-solid fa-envelope"></i></div>
            <div className="text">
              <h3>{t("contact.email.title")}</h3>
              <p>{t("contact.email.text")}</p>
            </div>
          </div>

          <h2 className="txt">{t("contact.form.title")}</h2>
        </div>

        {/* CONTACT FORM */}
        <div className="containerForm">
          <form>
            <h2>{t("contact.form.title")}</h2>

            <div className="inputBox">
              <input type="text" required />
              <span>{t("contact.form.name")}</span>
            </div>

            <div className="inputBox">
              <input type="email" required />
              <span>{t("contact.form.email")}</span>
            </div>

            <div className="inputBox">
              <textarea required></textarea>
              <span>{t("contact.form.message")}</span>
            </div>

            <div className="inputBox">
              <input type="submit" value={t("contact.form.send")} />
            </div>
          </form>
        </div>
      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>
    </section>
  );
};

export default Contact;

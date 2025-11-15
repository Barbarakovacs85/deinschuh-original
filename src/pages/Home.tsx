// src/pages/Home.tsx
import React from "react";
import { useTranslation } from "react-i18next";
import NeonCircle from "../components/NeonCircle";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";

// Type cast a hibamentes TSX-hez
const FaInstagram = FaIcons.FaInstagram as unknown as React.ComponentType<any>;
const FaYoutube = FaIcons.FaYoutube as unknown as React.ComponentType<any>;
const FaLinkedin = FaIcons.FaLinkedin as unknown as React.ComponentType<any>;
const FaTiktok = FaIcons.FaTiktok as unknown as React.ComponentType<any>;
const FaTwitter = FaIcons.FaTwitter as unknown as React.ComponentType<any>;
const FaWhatsapp = FaIcons.FaWhatsapp as unknown as React.ComponentType<any>;
const MdEmail = MdIcons.MdEmail as unknown as React.ComponentType<any>;
const MdPhone = MdIcons.MdPhone as unknown as React.ComponentType<any>;

export default function Home() {
  const { t } = useTranslation();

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

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-10 bg-black text-white relative gap-10 md:gap-20">
      
      {/* Social sidebar */}
      <div className="flex md:flex-col flex-row md:items-end items-center gap-6 border-r md:border-r border-b md:border-b-0 border-white/30 pr-4 md:pr-4 pb-4 md:pb-6 w-full md:w-[70px] backdrop-blur-sm shadow-[0_0_25px_rgba(255,255,255,0.8)] rounded-3xl bg-white/10" style={{ paddingTop: "25px" }} >
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.Icon.name}
            className="relative group"
          >
            <div
              style={{
                animation: "float 3s ease-in-out infinite",
                display: "inline-block",
              }}
            >
              <link.Icon
                size={32}
                className={`${link.color} transition-transform duration-300 group-hover:scale-110`}
              />
            </div>
            <span className="absolute top-[100%] left-1/2 -translate-x-1/2 w-10 h-2 bg-white/40 rounded-full blur-xl"></span>
          </a>
        ))}
      </div>

      {/* Text + title */}
      <div className="flex-1 max-w-2xl text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 sm:mb-8">{t("home_title")}</h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300">{t("home_text")}</p>
      </div>

      {/* NeonCircle kép */}
      <div className="w-full md:w-[450px] flex justify-center mt-6 md:mt-0">
        <NeonCircle imageSrc={`${process.env.PUBLIC_URL}/assets/shue1.jpg`} size={850} />
      </div>

      {/* Lebegő animációhoz */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isOpen, setIsOpen] = useState(false); // hamburger menü állapota

  const navLinks = [
    { to: "/", labelKey: "nav_home" },
    { to: "/contact", labelKey: "nav_contact" },
    { to: "/customize", labelKey: "nav_customize" },
  ];

  // Canvas logó effekt
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = `${process.env.PUBLIC_URL}/assets/image/logo.jpg`;

    img.onload = () => {
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = img.width;
      tempCanvas.height = img.height;
      const tCtx = tempCanvas.getContext("2d");
      if (!tCtx) return;

      tCtx.drawImage(img, 0, 0);

      const gradient = tCtx.createLinearGradient(0, 0, 0, img.height);
      gradient.addColorStop(0, "rgba(0,0,0,1)");
      gradient.addColorStop(0.85, "rgba(0,0,0,1)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");

      tCtx.globalCompositeOperation = "destination-in";
      tCtx.fillStyle = gradient;
      tCtx.fillRect(0, 0, img.width, img.height);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);
    };
  }, []);

  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50 relative">

      {/* Logó */}
      <div className="flex items-center relative">
        <canvas ref={canvasRef} width={128} height={128} className="w-32 h-auto ml-2.5" />
        <span className="absolute bottom-0 w-32 h-2 bg-white/20 rounded-full blur-xl"></span>
      </div>

      {/* Desktop menü */}
      <div className="hidden md:flex gap-12 text-2xl font-bold">
        {navLinks.map((link, index) => (
          <Link key={index} to={link.to} className="relative group">
            <span className="relative z-10 group-hover:text-[#0ef] transition-colors duration-500">
              {t(link.labelKey)}
            </span>
            <span className="
              absolute top-0 left-0 w-full h-full
              z-[-1] rounded-[15px]
              border-b-2 border-[#0ef]
              scale-0 translate-y-[50px] opacity-0
              transition-all duration-500
              group-hover:scale-100 group-hover:translate-y-0 group-hover:opacity-100
            "></span>
          </Link>
        ))}
      </div>

      {/* Nyelvváltó gombok */}
      <div className="hidden md:flex gap-2">
        <button onClick={() => i18n.changeLanguage("hu")} className="px-1 py-1 hover:scale-110 transition-transform shadow rounded">
          <img src={`${process.env.PUBLIC_URL}/assets/image/hu.png`} alt="HU" className="w-10 h-10" />
        </button>
        <button onClick={() => i18n.changeLanguage("en")} className="px-1 py-1 hover:scale-110 transition-transform shadow rounded">
          <img src={`${process.env.PUBLIC_URL}/assets/image/en.png`} alt="EN" className="w-10 h-10" />
        </button>
        <button onClick={() => i18n.changeLanguage("de")} className="px-1 py-1 hover:scale-110 transition-transform shadow rounded">
          <img src={`${process.env.PUBLIC_URL}/assets/image/de.png`} alt="DE" className="w-10 h-10" />
        </button>
      </div>

      {/* Hamburger menü gomb mobilra */}
      <div className="md:hidden flex items-center gap-2">
        <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* Mobil nyelvváltók */}
        <button onClick={() => i18n.changeLanguage("hu")}>
          <img src={`${process.env.PUBLIC_URL}/assets/image/hu.png`} alt="HU" className="w-8 h-8" />
        </button>
        <button onClick={() => i18n.changeLanguage("en")}>
          <img src={`${process.env.PUBLIC_URL}/assets/image/en.png`} alt="EN" className="w-8 h-8" />
        </button>
        <button onClick={() => i18n.changeLanguage("de")}>
          <img src={`${process.env.PUBLIC_URL}/assets/image/de.png`} alt="DE" className="w-8 h-8" />
        </button>
      </div>

      {/* Mobil menü */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black text-white flex flex-col items-center gap-4 py-4 md:hidden z-50">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.to}
              className="text-xl font-bold py-2 px-4 w-full text-center hover:bg-gray-900 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

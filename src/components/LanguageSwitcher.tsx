import React from "react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <div className="absolute top-4 left-4 flex gap-2">
      <button
        onClick={() => i18n.changeLanguage("hu")}
        className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600"
      >
        HU
      </button>
      <button
        onClick={() => i18n.changeLanguage("en")}
        className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600"
      >
        EN
      </button>
      <button
        onClick={() => i18n.changeLanguage("de")}
        className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600"
      >
        DE
      </button>
    </div>
  );
};

export default LanguageSwitcher;

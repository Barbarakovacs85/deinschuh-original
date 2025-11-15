import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const shoes = [
  { name: "black-w", image: "black-w.png", talp: "white" },
  { name: "blue-w", image: "blue-w.png", talp: "white" },
  { name: "braun-w", image: "braun-w.png", talp: "white" },
  { name: "grün-w", image: "grün-w.png", talp: "white" },
  { name: "lill-w", image: "lill-w.png", talp: "white" },
  { name: "orange-w", image: "orange-w.png", talp: "white" },
  { name: "pink-w", image: "pink-w.png", talp: "white" },
  { name: "red-w", image: "red-w.png", talp: "white" },
  { name: "türkis-w", image: "türkis-w.png", talp: "white" },
  { name: "yellow-w", image: "yellow-w.png", talp: "white" },
  { name: "black-b", image: "black-b.png", talp: "black" },
  { name: "blue-b", image: "blue-b.png", talp: "black" },
  { name: "braun-b", image: "braun-b.png", talp: "black" },
  { name: "grün-b", image: "grün-b.png", talp: "black" },
  { name: "lill-b", image: "lill-b.png", talp: "black" },
  { name: "orange-b", image: "orange-b.png", talp: "black" },
  { name: "pink-b", image: "pink-b.png", talp: "black" },
  { name: "red-b", image: "red-b.png", talp: "black" },
  { name: "türkis-b", image: "türkis-b.png", talp: "black" },
  { name: "yellow-b", image: "yellow-b.png", talp: "black" },
  { name: "White", image: "White.png", talp: "white" },
];

const sizes = [33, 34, 35, 36, 37, 38, 39, 40, 41];

export default function Customize() {
  const { t } = useTranslation();

  const [selectedShoe, setSelectedShoe] = useState("White.png");
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);

  const thumbnails = shoes.slice(0, 4);
  const whiteSoles = shoes.filter((s) => s.talp === "white").slice(0, 10);
  const blackSoles = shoes.filter((s) => s.talp === "black").slice(0, 10);

  const handleOrder = async () => {
    if (!name || !email || !accepted || !selectedSize) {
      alert(t("customize.fill_all_fields"));
      return;
    }

    const formData = { selectedShoe, selectedSize, name, email };

    try {
      const response = await fetch("/send-order.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.text();
      alert(data);
      setShowModal(false);
      setName("");
      setEmail("");
      setAccepted(false);
      setSelectedSize(null);
    } catch (err) {
      alert(t("customize.order_error"));
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto p-4 md:p-6">

      {/* BAL OLDAL – Nagy kép + kis képek */}
      <div className="flex flex-col md:flex-row gap-4 items-center md:mt-[100px]">
        <div className="flex flex-row md:flex-col gap-4 md:gap-6 order-2 md:order-1 overflow-x-auto md:overflow-visible">
          {thumbnails.map((s) => (
            <div
              key={s.image}
              className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded border-2 cursor-pointer ${
                selectedShoe === s.image ? "border-blue-500" : "border-gray-300"
              }`}
              onClick={() => setSelectedShoe(s.image)}
            >
              <img src={`/assets/shoes/${s.image}`} alt={s.name} className="object-contain w-full h-full p-1" />
            </div>
          ))}
        </div>

        <div className="w-64 h-64 md:w-[450px] md:h-[450px] bg-gray-100 rounded-lg border flex items-center justify-center order-1 md:order-2">
          <img
            src={`/assets/shoes/${selectedShoe}`}
            alt="Selected shoe"
            className="object-contain w-full h-full p-2 md:p-4"
          />
        </div>
      </div>

      {/* JOBB OLDAL – Választó panelek */}
      <div className="flex-1 flex flex-col gap-6 md:gap-10">

        {/* Fehér talpú cipők */}
        <div>
          <h2 className="text-lg md:text-xl font-bold mb-2">{t("customize.white_shoes")}</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 md:gap-3">
            {whiteSoles.map((s) => (
              <div
                key={s.image}
                className={`w-10 h-10 md:w-24 md:h-14 flex items-center justify-center border rounded cursor-pointer ${
                  selectedShoe === s.image ? "border-blue-500" : "border-gray-300"
                }`}
                onClick={() => setSelectedShoe(s.image)}
              >
                <img src={`/assets/shoes/${s.image}`} alt={s.name} className="object-contain w-full h-full p-1" />
              </div>
            ))}
          </div>
        </div>

        {/* Fekete talpú cipők */}
        <div>
          <h2 className="text-lg md:text-xl font-bold mb-2">{t("customize.black_shoes")}</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 md:gap-3">
            {blackSoles.map((s) => (
              <div
                key={s.image}
                className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border rounded cursor-pointer ${
                  selectedShoe === s.image ? "border-blue-500" : "border-gray-300"
                }`}
                onClick={() => setSelectedShoe(s.image)}
              >
                <img src={`/assets/shoes/${s.image}`} alt={s.name} className="object-contain w-full h-full p-1" />
              </div>
            ))}
          </div>
        </div>

        {/* Méret választás */}
        <div>
          <h2 className="text-lg md:text-xl font-bold mb-2">{t("customize.select_size")}</h2>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 md:gap-4">
            {sizes.map((size) => (
              <div
                key={size}
                className="w-10 h-10 md:w-14 md:h-14 bg-[#0ef] text-black font-bold flex items-center justify-center rounded border border-[#0ef] cursor-pointer"
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </div>
            ))}
          </div>
        </div>

        <button
          className="bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
          onClick={() => setShowModal(true)}
        >
          {t("customize.proceed_order")}
        </button>
      </div>

      {/* MODÁL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div className="bg-white p-6 rounded w-full max-w-sm md:max-w-md">
            <h2 className="text-xl text-black font-bold mb-4">{t("customize.order_modal_title")}</h2>
            <img src={`/assets/shoes/${selectedShoe}`} alt="Shoe" className="w-32 h-32 object-contain mb-2 mx-auto" />
            <p className="text-black font-bold mb-2">
              {t("customize.size")}: {selectedSize ? selectedSize : t("customize.choose_size")}
            </p>
            <input
              type="text"
              placeholder={t("customize.name")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border w-full mb-2 p-2 rounded text-black"
            />
            <input
              type="email"
              placeholder={t("customize.email")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border w-full mb-2 p-2 rounded text-black"
            />
            <label className="flex items-center mb-2 text-black">
              <input
                type="checkbox"
                checked={accepted}
                onChange={() => setAccepted(!accepted)}
                className="mr-2"
              />
              {t("customize.accept_terms")}
            </label>
            <button
              onClick={handleOrder}
              className="bg-blue-600 text-white px-4 py-2 rounded w-full mb-2"
            >
              {t("customize.order_button")}
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="underline text-red-500 w-full text-center"
            >
              {t("customize.cancel_button")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

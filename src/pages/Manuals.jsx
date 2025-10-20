import { useState } from "react";
import { Download } from "lucide-react";

import chevroletMalibu from "../assets/cars/malibu.png";
import chevroletTracker from "../assets/cars/tracker.png";
import chevroletOnix from "../assets/cars/onix.png";
import chevroletDamas from "../assets/cars/damas.png";
import chevroletCobalt from "../assets/cars/cobalt.png";
import chevroletCaptiva from "../assets/cars/captiva.png";

import jetourX50 from "../assets/cars/jetour-x50.png";
import jetourX70 from "../assets/cars/jetour-x70.png";
import jetourT2 from "../assets/cars/jetour-T2.png";
import jetourDashing from "../assets/cars/jetour-dashing.png";

import soueastS07 from "../assets/cars/soueast-s07.png";
import soueastS09 from "../assets/cars/soueast-s09.png";

import mgZS from "../assets/cars/mg-zs.png";

export default function Manuals() {
  const brands = ["Chevrolet", "Jetour", "Soueast", "MG"];
  const models = {
    Chevrolet: ["Malibu XL", "Tracker", "Onix", "Damas", "Cobalt", "Captiva"],
    Jetour: ["X50", "X70", "T2", "Dashing"],
    Soueast: ["S07", "S09"],
    MG: ["ZS"],
  };

  const modelImages = {
    "Malibu XL": chevroletMalibu,
    Tracker: chevroletTracker,
    Onix: chevroletOnix,
    Damas: chevroletDamas,
    Cobalt: chevroletCobalt,
    Captiva: chevroletCaptiva,
    X50: jetourX50,
    X70: jetourX70,
    T2: jetourT2,
    Dashing: jetourDashing,
    S07: soueastS07,
    S09: soueastS09,
    ZS: mgZS,
  };


  const modelManuals = {
    "Malibu XL":
      "https://admin.olamavto.uz/storage/files/b7cfef30-6ee8-4b20-b9c5-29f7790b6c9e.pdf",
    Tracker: "https://admin.olamavto.uz/storage/files/f3bdca38-538a-427c-9a40-1a62f2853aa8.pdf?_gl=1*1a2e0q4*_gcl_au*Nzc3Mzc0MjQxLjE3NjAwMzc0MDc.",
    Onix: "https://admin.olamavto.uz/storage/files/ce2d275c-829e-4960-a0c6-923794e5117a.pdf?_gl=1*1s21vai*_gcl_au*Nzc3Mzc0MjQxLjE3NjAwMzc0MDc.",
    Damas: "https://admin.olamavto.uz/storage/files/adfbe44c-c3ef-4f0a-bc3b-2611c176e183.pdf?_gl=1*1s21vai*_gcl_au*Nzc3Mzc0MjQxLjE3NjAwMzc0MDc.",
    Cobalt: "https://admin.olamavto.uz/storage/files/dc7df678-57fb-4f23-b490-ed686fbdfb89.pdf?_gl=1*ts4jew*_gcl_au*Nzc3Mzc0MjQxLjE3NjAwMzc0MDc.",
    Captiva: "https://admin.olamavto.uz/storage/files/b0e0a265-c6d1-4020-a96c-832df3dc3794.pdf?_gl=1*aqyn1r*_gcl_au*Nzc3Mzc0MjQxLjE3NjAwMzc0MDc.",
    X50: "https://jetour-ru.com/media-link/x50-manual",
    X70: "https://jetour-ru.com/media-link/x70-plus-rukovodstvo",
    T2: "https://jetour-ru.com/media-link/t2-manual",
    Dashing: "https://jetour-ru.com/media-link/dashing-manual",
    S07: "https://soueast.ru/media-link/manuals-S07",
    S09: "https://soueastqatar.com/wp-content/uploads/brochures/Soueast%20S09%20Brochure.pdf",
    ZS: "https://admin.olamavto.uz/storage/files/126cf7d8-caee-4b90-b673-5d4bd58790b3.pdf?_gl=1*2sdldj*_gcl_au*Nzc3Mzc0MjQxLjE3NjAwMzc0MDc.",
  };

  const [activeBrand, setActiveBrand] = useState("Chevrolet");
  const [activeModel, setActiveModel] = useState("Malibu XL");

  const pdfUrl = modelManuals[activeModel];

  return (
    <section className="w-full min-h-screen bg-white py-12 px-6">
    
      <div className="text-center mb-10">
        <p className="text-red-600 uppercase tracking-wide font-medium mb-3">
          Руководства по эксплуатации
        </p>
        <h1 className="text-[32px] font-bold leading-snug text-black">
          Скачайте в PDF или просмотрите онлайн. <br />
          <span className="text-black font-bold">
            Просто выберите марку и модель вашего автомобиля из списка.
          </span>
        </h1>
      </div>

      
      <div className="max-w-6xl mx-auto bg-gray-100 rounded-3xl flex flex-col lg:flex-row overflow-hidden">
       
        <div className="lg:w-1/2 w-full p-4 flex items-center justify-center">
          <img
            src={modelImages[activeModel]}
            alt={activeModel}
            className="rounded-2xl w-full h-auto object-cover"
          />
        </div>

       
        <div className="lg:w-1/2 w-full bg-gray-100 p-8 flex flex-col justify-center">
          
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4">
              <span className="text-lg font-medium text-gray-800 w-6 text-center">
                1.
              </span>
              <select
                value={activeBrand}
                onChange={(e) => {
                  const brand = e.target.value;
                  setActiveBrand(brand);
                  setActiveModel(models[brand][0]);
                }}
                className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none"
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-lg font-medium text-gray-800 w-6 text-center">
                2.
              </span>
              <select
                value={activeModel}
                onChange={(e) => setActiveModel(e.target.value)}
                className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none"
              >
                {models[activeBrand].map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>
          </div>

          
          <div className="flex items-center gap-6 mt-2">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-3 bg-red-600 text-white rounded-full text-lg font-medium hover:bg-red-700 transition"
            >
              Открыть
            </a>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-red-600 text-lg font-medium hover:text-red-700 transition"
            >
              Скачать <Download size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

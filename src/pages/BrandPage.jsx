import { useParams } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


import malibuImg from "../assets/malibu.png";
import trackerImg from "../assets/tracker.png";
import onixImg from "../assets/onix.png";
import damasImg from "../assets/damas.png";
import cobaltImg from "../assets/cobalt.png";
import captivaImg from "../assets/captiva.png";

import jetourX50 from "../assets/jetour-x50.png";
import jetourX70 from "../assets/jetour-x70.png";
import jetourT2 from "../assets/jetour-t2.png";
import jetourDashing from "../assets/jetour-dashing.png";

import soueastS07 from "../assets/soueast-s07.png";
import soueastS09 from "../assets/soueast-s09.png";

import mgZS from "../assets/mg-zs.png";

const brands = [
  {
    name: "Chevrolet",
    description:
      "Chevrolet — один из старейших автомобильных брендов, сочетающий надежность, доступность и современный дизайн.",
    models: [
      { name: "Malibu", price: "от 320 000 000 UZS", image: malibuImg },
      { name: "Tracker", price: "от 260 000 000 UZS", image: trackerImg },
      { name: "Onix", price: "от 240 000 000 UZS", image: onixImg },
      { name: "Damas", price: "от 110 000 000 UZS", image: damasImg },
      { name: "Cobalt", price: "от 150 000 000 UZS", image: cobaltImg },
      { name: "Captiva", price: "от 330 000 000 UZS", image: captivaImg },
    ],
  },
  {
    name: "Jetour",
    description:
      "Jetour — современный китайский бренд, сочетающий премиальные технологии, комфорт и стиль по доступной цене.",
    models: [
      { name: "X50", price: "от 280 000 000 UZS", image: jetourX50 },
      { name: "X70", price: "от 310 000 000 UZS", image: jetourX70 },
      { name: "T2", price: "от 345 000 000 UZS", image: jetourT2 },
      { name: "Dashing", price: "от 360 000 000 UZS", image: jetourDashing },
    ],
  },
  {
    name: "Soueast",
    description:
      "Soueast — динамично развивающийся производитель, известный своими технологичными и безопасными автомобилями.",
    models: [
      { name: "S07", price: "от 220 000 000 UZS", image: soueastS07 },
      { name: "S09", price: "от 250 000 000 UZS", image: soueastS09 },
    ],
  },
  {
    name: "MG",
    description:
      "MG — британский бренд с историей, объединяющий элегантный дизайн и современные технологии.",
    models: [{ name: "ZS", price: "от 400 000 000 UZS", image: mgZS }],
  },
];

export default function BrandPage() {
  const { brandName } = useParams();
  const [showModels, setShowModels] = useState(false);

  const brand = brands.find(
    (b) => b.name.toLowerCase() === brandName.toLowerCase()
  );

  if (!brand) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-white text-black">
        Бренд <span className="font-semibold mx-1">{brandName}</span> не найден 😕
      </div>
    );
  }

  return (
    <div className="w-full min-h- bg-white text-black">
      <div className="max-w-6xl mx-auto px-6 py-16">
  
        <h1 className="text-4xl font-bold mb-4">{brand.name}</h1>
        <p className="text-gray-600 mb-8 text-lg max-w-3xl">{brand.description}</p>

        <button
          onClick={() => setShowModels(!showModels)}
          className="bg-red-600 hover:bg-red-700 transition text-white px-8 py-3 rounded-full font-semibold"
        >
          {showModels ? "Скрыть модели" : "Смотреть все модели"}
        </button>

        
        <AnimatePresence>
          {showModels && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
            >
              {brand.models.map((model) => (
                <motion.div
                  key={model.name}
                  className="bg-gray-100 p-6 rounded-3xl text-center border border-gray-200 hover:shadow-lg transition"
                  whileHover={{ scale: 1.03 }}
                >
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-3/4 mx-auto mb-4 object-contain"
                  />
                  <h3 className="text-xl font-semibold mb-2">{model.name}</h3>
                  <p className="text-gray-600">{model.price}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

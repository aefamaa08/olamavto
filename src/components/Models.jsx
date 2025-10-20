import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";


import chevrolet from "../assets/chl.png";
import jetour from "../assets/jetour.png";
import s from "../assets/s.png";
import mg from "../assets/mg.png";


import malibu from "../assets/cars/malibu.png";
import tracker from "../assets/cars/tracker.png";
import onix from "../assets/cars/onix.png";
import damas from "../assets/cars/damas.png";
import cobalt from "../assets/cars/cobalt.png";
import captiva from "../assets/cars/captiva.png";

import jetourX50 from "../assets/cars/jetour-x50.png";
import jetourX70 from "../assets/cars/jetour-x70.png";
import jetourT2 from "../assets/cars/jetour-t2.png";
import jetourDashing from "../assets/cars/jetour-dashing.png";

import soueastS07 from "../assets/cars/soueast-s07.png";
import soueastS09 from "../assets/cars/soueast-s09.png";

import mgZS from "../assets/cars/mg-zs.png";

export default function Models() {
  const cars = [
    {
      brand: "Chevrolet",
      logo: chevrolet,
      price: "От 92,909,000 UZS",
      colors: ["#3b3b3b", "#0046ff", "#ff2b2b"],
      models: [
        { name: "Malibu XL", img: malibu },
        { name: "Tracker", img: tracker },
        { name: "Onix", img: onix },
        { name: "Damas", img: damas },
        { name: "Cobalt", img: cobalt },
        { name: "Captiva", img: captiva },
      ],
    },
    {
      brand: "Jetour",
      logo: jetour,
      price: "От 247,000,000 UZS",
      colors: ["#111", "#c9c9c9", "#cc0000"],
      models: [
        { name: "X50", img: jetourX50 },
        { name: "X70", img: jetourX70 },
        { name: "T2", img: jetourT2 },
        { name: "Dashing", img: jetourDashing },
      ],
    },
    {
      brand: "Soueast",
      logo: s,
      price: "От 351,000,000 UZS",
      colors: ["#333", "#1e90ff", "#b22222"],
      models: [
        { name: "507", img: soueastS07 },
        { name: "509", img: soueastS09 },
      ],
    },
    {
      brand: "MG",
      logo: mg,
      price: "От 249,900,000 UZS",
      colors: ["#000", "#999", "#ff0000"],
      models: [{ name: "ZS", img: mgZS }],
    },
  ];

  const [selectedModels, setSelectedModels] = useState({});

  useEffect(() => {
    const initialSelection = {};
    cars.forEach((car) => {
      initialSelection[car.brand] = car.models[0].img;
    });
    setSelectedModels(initialSelection);
  }, []);

  const handleModelClick = (brand, img) => {
    setSelectedModels((prev) => ({
      ...prev,
      [brand]: img,
    }));
  };

  return (
    <section className="w-full py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-12">
          <p className="text-red-600 text-sm font-semibold uppercase tracking-wide">
            Бренды и модели
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            Официальный дилер брендов Chevrolet, MG, Jetour и Soueast в Узбекистане
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            В нашем ассортименте — модели, которые сочетают передовые технологии,
            стильный дизайн и высокое качество. У нас вы найдете идеальный автомобиль.
          </p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col items-center text-center"
            >
              
              <img src={car.logo} alt={car.brand} className="h-20 w-40 mb-4 opacity-80" />

             
              <img
                src={
                  selectedModels[car.brand] || car.models[0].img
                }
                alt={car.brand}
                className="h-40 object-contain mb-4 transition-all duration-300"
              />

              <p className="font-semibold text-gray-900 text-sm md:text-base mb-2">
                {car.price}
              </p>

              

              
              <div className="flex flex-wrap gap-2 justify-center mb-4">
                {car.models.map((m, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleModelClick(car.brand, m.img)}
                    className={`px-3 py-1 rounded-full text-sm transition-all duration-200 ${
                      selectedModels[car.brand] === m.img
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>

              <button className="mt-auto flex items-center space-x-2 text-red-600 hover:text-red-700 hover:underline transition-all duration-200">
                <span>Подробнее</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

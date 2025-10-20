import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";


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

export default function DropDown({ onClose, isVisible }) {
  const [activeBrand, setActiveBrand] = useState("Chevrolet");
  const [activeModel, setActiveModel] = useState("Malibu");
  const [fade, setFade] = useState(true);
  const navigate = useNavigate();

  const brands = [
    {
      name: "Chevrolet",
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
      models: [
        { name: "X50", price: "от 280 000 000 UZS", image: jetourX50 },
        { name: "X70", price: "от 310 000 000 UZS", image: jetourX70 },
        { name: "T2", price: "от 345 000 000 UZS", image: jetourT2 },
        { name: "Dashing", price: "от 360 000 000 UZS", image: jetourDashing },
      ],
    },
    {
      name: "Soueast",
      models: [
        { name: "S07", price: "от 220 000 000 UZS", image: soueastS07 },
        { name: "S09", price: "от 250 000 000 UZS", image: soueastS09 },
      ],
    },
    {
      name: "MG",
      models: [{ name: "ZS", price: "от 400 000 000 UZS", image: mgZS }],
    },
  ];

  const active = brands.find((b) => b.name === activeBrand);
  const currentModel = active?.models?.find((m) => m.name === activeModel);

  useEffect(() => {
    if (active?.models?.length) {
      setActiveModel(active.models[0].name);
    }
  }, [activeBrand]);

  const handleModelChange = (modelName) => {
    if (modelName === activeModel) return;
    setFade(false);
    setTimeout(() => {
      setActiveModel(modelName);
      setFade(true);
    }, 250);
  };

  const goToModelPage = () => {
    navigate(`/models/${activeModel}`);
    onClose();
  };

  const goToBrandPage = () => {
    navigate(`/brands/${activeBrand}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
         
<motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />


          
          <motion.div
            className="fixed left-1/2 top-[90px] z-50 -translate-x-1/2"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: "spring", stiffness: 150, damping: 18 },
            }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
          >
            <div className="bg-white text-black shadow-2xl rounded-3xl border border-gray-100 w-[85vw] max-w-[1200px] overflow-hidden">
              <div className="flex justify-between items-start space-x-10 p-8">
                
                <div className="w-1/5 flex flex-col space-y-4 border-r border-gray-200 pr-6">
                  {brands.map((brand) => (
                    <button
                      key={brand.name}
                      onClick={() => setActiveBrand(brand.name)}
                      className={`text-left text-lg font-medium transition-all ${
                        activeBrand === brand.name
                          ? "text-red-600 font-semibold"
                          : "text-gray-700 hover:text-red-600"
                      }`}
                    >
                      {brand.name}
                    </button>
                  ))}
                </div>

                
                <div className="w-2/5 border-r border-gray-200 px-6">
                  <h2 className="text-2xl font-bold mb-2">{active.name}</h2>
                  <p className="text-gray-600 mb-6">
                    {currentModel?.price || "—"}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {active.models.map((model) => (
                      <button
                        key={model.name}
                        onClick={() => handleModelChange(model.name)}
                        className={`rounded-full px-8 py-2.5 text-sm font-semibold transition-all ${
                          activeModel === model.name
                            ? "bg-red-600 text-white shadow-md"
                            : "bg-gray-50 text-gray-800 border border-gray-200 hover:bg-gray-100"
                        }`}
                      >
                        {model.name}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={goToModelPage}
                      className="border border-red-600 text-red-600 rounded-full px-6 py-2 text-sm font-semibold hover:bg-red-50 transition"
                    >
                      О модели
                    </button>
                    <button
                      onClick={goToBrandPage}
                      className="flex items-center text-red-600 hover:text-red-700 transition text-sm font-semibold"
                    >
                      О бренде
                      <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </div>

                
                <div className="w-2/5 flex items-center justify-center">
                  {currentModel && (
                    <motion.img
                      key={currentModel.image}
                      src={currentModel.image}
                      alt={currentModel.name}
                      className="w-[80%] object-contain"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

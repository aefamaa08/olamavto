import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import serviceImg from "../assets/service.png";
import serv from "../assets/serv.png";
import servi from "../assets/servi.png";
import offers from "../assets/o.png"
export default function Owners({ isVisible, onClose }) {
  const [activeTab, setActiveTab] = useState("Сервис");
  const navigate = useNavigate();

  const menu = ["Сервис", "Гарантия", "Акции", "Руководства по эксплуатации"];

  const content = {
    "Сервис": {
      title: "Сервисный центр Olam Avto",
      text: "Профессиональное обслуживание автомобилей всех брендов. Только сертифицированное оборудование и оригинальные запчасти.",
      img: serviceImg,
    },
    "Гарантия": {
      title: "Гарантия на автомобили Olam Avто",
      text: "Каждый автомобиль проходит тщательную проверку и предоставляется с официальной гарантией производителя.",
      img: serv,
    },
    "Акции": {
      title: "Акции и специальные предложения",
      text: "Скидки на сервис, бесплатная диагностика и сезонные предложения для постоянных клиентов.",
      img: offers,
    },
    "Руководства по эксплуатации": {
      title: "Руководства по эксплуатации",
      text: "Здесь вы можете ознакомиться с инструкциями и руководствами по использованию автомобилей разных моделей.",
      img: servi,
    },
  };

  const active = content[activeTab];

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
              <div className="flex flex-col md:flex-row gap-10 p-8">
             
                <div className="w-full md:w-1/4 flex flex-col space-y-5 border-r border-gray-200 pr-6">
                  {menu.map((item) => (
                    <button
                      key={item}
                      onClick={() => setActiveTab(item)}
                      className={`text-left text-lg font-semibold transition-all ${
                        activeTab === item
                          ? "text-red-600"
                          : "text-gray-700 hover:text-red-500"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                
                <motion.div
                  key={activeTab}
                  className="w-full md:w-3/4 relative overflow-hidden rounded-2xl cursor-pointer group"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => {
                    if (activeTab === "Сервис") {
                      onClose();
                      navigate("/service-center");
                    } else if (activeTab === "Гарантия") {
                      onClose();
                      navigate("/warranty");
                    } else if (activeTab === "Акции") {
                      onClose();
                      navigate("/specialoffers", { state: { tab: "service" } });
                    }
                    else if (activeTab === "Руководства по эксплуатации") {
  onClose();
  navigate("/manuals");
}

                  }}
                >
                  <img
                    src={active.img}
                    alt={active.title}
                    className="w-full h-[400px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-2xl flex flex-col justify-center items-center text-center p-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      {active.title}
                    </h2>
                    <p className="text-gray-200 max-w-xl">{active.text}</p>

                    {(activeTab === "Сервис" ||
                      activeTab === "Гарантия" ||
                      activeTab === "Акции") && (
                      <p className="text-sm text-gray-300 mt-4">
                        
                      </p>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

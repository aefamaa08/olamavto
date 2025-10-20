import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom"; 
import official from "../assets/official.png";
import compunet from "../assets/compunet.png";
import jetour0 from "../assets/jetour0.png";
import chevrolet0 from "../assets/chevrolet0.png";

export default function NewOffers() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("offers");


  useEffect(() => {
    if (location.state?.tab) {
      setActiveTab(location.state.tab);
    }
  }, [location.state]);

  const tabs = [
    { id: "offers", label: "Спецпредложения" },
    { id: "service", label: "Акции сервиса" },
    { id: "news", label: "Новости компании" },
  ];

  const handleTabClick = (id) => setActiveTab(id);
  const handleCardClick = (path) => navigate(path);

  return (
    <section className="w-full bg-[#f2f4f7] text-black py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-3">
          Регулярные предложения Olamavto
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
          Наша цель — обеспечить ваш автомобиль качественным обслуживанием,
          которое гарантирует его надёжность и долговечность.
        </p>

        
        <div className="flex justify-center gap-10 text-gray-700 text-base font-medium mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`relative pb-1 transition-all duration-300 ${
                activeTab === tab.id
                  ? "text-black after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-black"
                  : "hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

       
        <div className="relative min-h-[400px]">
          
          <div
            className={`transition-opacity duration-500 ${
              activeTab === "offers"
                ? "opacity-100 visible"
                : "opacity-0 invisible absolute"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div
                onClick={() => handleCardClick("/specialoffers/jetour")}
                className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="w-full h-64">
                  <img
                    src={jetour0}
                    alt="Jetour offer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    Кроссоверы Jetour под 0%, подарки в комплекте!
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Стиль, комфорт и технологии стали ещё доступнее. Подарки до
                    5 000 000 сум...
                  </p>
                  <ArrowRight className="text-gray-800 w-5 h-5" />
                </div>
              </div>

              <div
                onClick={() => handleCardClick("/specialoffers/tracker")}
                className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="w-full h-64">
                  <img
                    src={chevrolet0}
                    alt="Tracker offer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    Ваш Tracker, Onix и Damas с процентной ставкой от 0%!
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Рассрочка от 0% и подарки при покупке в официальных салонах
                    Olamavto...
                  </p>
                  <ArrowRight className="text-gray-800 w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

       
          <div
            className={`transition-opacity duration-500 ${
              activeTab === "service"
                ? "opacity-100 visible"
                : "opacity-0 invisible absolute"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             
              <div
                onClick={() => handleCardClick("/service-offers/oil-change")}
                className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="w-full h-64">
                  <img
                    src={compunet}
                    alt="Service promo 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    Компьютерная диагностика при ремонте
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Диагностика вашего автомобиля бесплатно при заказе любых
                    ремонтных работ.
                  </p>
                  <ArrowRight className="text-gray-800 w-5 h-5" />
                </div>
              </div>

              
              <div
                onClick={() => handleCardClick("/service-offers/diagnostic")}
                className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="w-full h-64">
                  <img
                    src={official}
                    alt="Service promo 2"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    Официальный сервис Jetour – в Olamavto!
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Официальный сервисный центр Jetour OLAMAVTO предлагает
                    широкий спектр сервисных услуг, гарантируя высокий уровень
                    качества.
                  </p>
                  <ArrowRight className="text-gray-800 w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transition-opacity duration-500 ${
              activeTab === "news"
                ? "opacity-100 visible"
                : "opacity-0 invisible absolute"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div
                onClick={() => navigate("/public-offer")}
                className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="w-full h-64 flex items-center justify-center bg-[#f9fafb]">
                  <h3 className="text-xl font-bold text-[#D60000] text-center px-4">
                    Публичная оферта участия <br /> в розыгрыше
                  </h3>
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-semibold mb-2">
                    Публичная оферта участия в розыгрыше
                  </h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Настоящий документ является официальным предложением
                    (офертой) компании Jetour Soueast Uzbekistan...
                  </p>
                  <ArrowRight className="text-gray-800 w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

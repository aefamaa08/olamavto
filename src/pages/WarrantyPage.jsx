import React, { useState } from "react";
import factory1 from "../assets/factory1.png";
import factory2 from "../assets/factory2.png";
import factory3 from "../assets/factory3.png";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function WarrantyPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white text-black min-h-screen pb-20">
      
      <div className="text-center pt-20">
        <p className="text-xs text-red-500 font-semibold uppercase tracking-wider">
          Информация о гарантии
        </p>
        <h1 className="text-2xl md:text-3xl font-bold mt-2">
          Все условия гарантии подробно прописаны в договоре.
        </h1>
      </div>

      
      <h2 className="text-center text-xl md:text-2xl font-semibold mt-10 mb-6">
        Особенности автомобиля
      </h2>

     
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
      
        <div className="relative">
          <img
            src={factory1}
            alt="Заводская гарантия"
            className="w-full h-[350px] object-cover rounded-2xl"
          />
          <div className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow-lg">
            Заводская гарантия
          </div>
        </div>

        
        <div className="relative">
          <img
            src={factory2}
            alt="Гарантия на кузов"
            className="w-full h-[350px] object-cover rounded-2xl"
          />
          <div className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow-lg">
            Гарантия на кузов
          </div>
        </div>

        
        <div className="relative">
          <img
            src={factory3}
            alt="Гарантия на запчасти"
            className="w-full h-[350px] object-cover rounded-2xl"
          />
          <div className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow-lg">
            Гарантия на запчасти
          </div>
        </div>
      </div>

   
      <div className="max-w-6xl mx-auto mt-10 px-4">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="bg-gray-100 rounded-xl flex justify-between items-center px-6 py-4 cursor-pointer hover:bg-gray-200 transition"
        >
          <p className="text-gray-700 font-medium">Гарантия</p>
          {isOpen ? (
            <ChevronUp className="text-gray-500" />
          ) : (
            <ChevronDown className="text-gray-500" />
          )}
        </div>

        {isOpen && (
          <div className="bg-gray-50 text-gray-700 rounded-b-xl mt-2 p-6 leading-relaxed">
            <p className="mb-2 font-semibold">Гарантия не распространяется на:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>
                расходные смазочные материалы, прочие элементы, используемые
                либо подверженные износу и разрушению при нормальной
                эксплуатации:
              </li>
              <ul className="list-disc ml-8 space-y-1">
                <li>фильтры всех типов;</li>
                <li>свечи зажигания;</li>
                <li>ведомый диск сцепления;</li>
                <li>щётки стеклоочистителей;</li>
                <li>плавкие предохранители;</li>
                <li>лампы накаливания;</li>
              </ul>
              <li>
                слабые посторонние звуки, относящиеся к категории акустического
                дискомфорта, шум, вибрация, не влияющие на характеристики и
                работоспособность автомобиля или его отдельных элементов;
              </li>
              <li>
                образование масляных пятен (запотеваний) в районе сальников и
                уплотнений, не влияющее на расход масла.
              </li>
            </ul>

            <p className="italic text-sm text-gray-500 mt-3">
              *Износ естественного характера — уменьшение пригодности детали
              (узла или агрегата) в результате нормального воздействия
              окружающей среды или износа.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

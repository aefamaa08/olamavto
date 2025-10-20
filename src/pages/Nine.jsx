import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Phone, MapPin, Box, Car } from "lucide-react";
import four from "../assets/nine.png";

export default function ServiceOfferOilChange() {
  const [selectedBrand, setSelectedBrand] = useState("");

  return (
    <section className="bg-[#f2f4f7] text-black py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <img
          src={four}
          alt="Jetour X50 в Olamavto"
          className="w-full h-120 object-cover rounded-2xl mb-10"
        />

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
         Просторный, солидный, твой. S09 ждёт тебя в Olamavto!
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-[#e5e7eb] p-8 rounded-3xl text-gray-800 leading-relaxed shadow-sm text-left">
  <p className="mb-4 font-medium text-lg">
    Современный и стильный кроссовер <strong>Soueast S09</strong> — уже в нашем официальном дилерском центре.
  </p>

  <p className="mt-3">
    Просторный салон, выразительный дизайн и современные технологии — всё для комфортной и уверенной езды.
  </p>

  <p className="mt-6 font-medium">Специальные условия:</p>
  <ul className="list-disc pl-6 mt-2 space-y-2">
    <li>Процентная ставка от <strong>0% годовых</strong></li>
    <li>Первоначальный взнос от <strong>25%</strong></li>
    <li>Сроком до <strong>5 лет</strong></li>
  </ul>

  <p className="mt-6 font-medium">
    Забронируйте свой автомобиль уже сегодня — только в <strong>Olamavto</strong>.
  </p>

  <div className="mt-6 text-gray-700">
    <p><strong>Адрес:</strong> ул. Элбек, 61/3 (метро Дустлик)</p>
    <p><strong>Подробности — по номеру:</strong> 1312</p>
  </div>
</div>



          {/* Форма */}
          <div className="bg-[#e5e7eb] p-8 rounded-3xl shadow-sm">
            <h3 className="text-xl font-semibold mb-3">
              Свяжитесь с нами — мы всегда на связи!
            </h3>
            <p className="mb-6">
              Заполните форму, и наш специалист свяжется с вами в кратчайшие сроки.
            </p>

            <form className="flex flex-col gap-4">
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-300">
                <User className="text-gray-600 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Ваше имя"
                  className="w-full outline-none text-sm bg-transparent"
                />
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-300">
                <Phone className="text-gray-600 w-5 h-5" />
                <input
                  type="tel"
                  placeholder="+998 - __ - ___ - __ - __"
                  className="w-full outline-none text-sm bg-transparent"
                />
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-300">
                <MapPin className="text-gray-600 w-5 h-5" />
                <select className="w-full outline-none text-sm bg-transparent">
                  <option value="">Выберите город</option>
                  <option>Ташкент</option>
                  <option>Самарканд</option>
                  <option>Бухара</option>
                  <option>Андижан</option>
                </select>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-300">
                <Box className="text-gray-600 w-5 h-5" />
                <select
                  className="w-full outline-none text-sm bg-transparent"
                  onChange={(e) => setSelectedBrand(e.target.value)}
                >
                  <option value="">Выберите бренд</option>
                  <option>Chevrolet</option>
                  <option>Jetour</option>
                  <option>Soueast</option>
                  <option>MG</option>
                </select>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-300">
                <Car className="text-gray-600 w-5 h-5" />
                <select
                  className="w-full outline-none text-sm bg-transparent"
                  disabled={!selectedBrand}
                >
                  <option value="">Выберите модель</option>
                  {selectedBrand === "Chevrolet" && (
                    <>
                      <option>Malibu</option>
                      <option>Tracker</option>
                      <option>Onix</option>
                      <option>Damas</option>
                      <option>Cobalt</option>
                      <option>Captiva</option>
                    </>
                  )}
                  {selectedBrand === "Jetour" && (
                    <>
                      <option>X50</option>
                      <option>X70</option>
                      <option>T2</option>
                      <option>Dashing</option>
                    </>
                  )}
                  {selectedBrand === "Soueast" && (
                    <>
                      <option>S07</option>
                      <option>S09</option>
                    </>
                  )}
                  {selectedBrand === "MG" && <option>ZS</option>}
                </select>
              </div>

              <p className="text-xs text-gray-600 mt-2 text-center">
                Отправляя форму, я соглашаюсь с{" "}
                <Link to="/privacy-policy" className="underline">
                  политикой конфиденциальности
                </Link>
              </p>

              <button
                type="submit"
                className="mt-4 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
              >
                Подать заявку
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
 
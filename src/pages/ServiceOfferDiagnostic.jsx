import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Phone, MapPin, Box, Car } from "lucide-react";
import official from "../assets/official.png";

export default function ServiceOfferOilChange() {
  const [selectedBrand, setSelectedBrand] = useState("");

  return (
    <section className="bg-[#f2f4f7] text-black py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        
        <img
          src={official}
          alt="Компьютерная диагностика при ремонте"
          className="w-full h-96 object-cover rounded-2xl mb-10"
        />

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
          
Официальный сервис Jetour – в Olamavto!
        </h2>

        
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

  <div className="bg-[#e5e7eb] p-8 rounded-3xl text-gray-800 leading-relaxed shadow-sm">
    <p>
      Официальный сервисный центр <span className="font-semibold">Jetour OLAMAVTO</span> предлагает широкий спектр сервисных услуг, гарантируя высокий уровень качества.
    </p>

    <ul className="list-disc pl-6 mt-4 space-y-2">
      <li>Мы работаем по стандартам производителей.</li>
      <li>Используем только оригинальные запасные части.</li>
      <li>Обеспечиваем комфорт, тепло и уют для наших клиентов.</li>
    </ul>

    <p className="mt-6 font-medium">
      Только до конца августа действует акция!
    </p>
    <p>
      Получите <strong>20% скидку</strong> на первое обслуживание и бесплатную диагностику вашего автомобиля.
    </p>

    <p className="mt-6">
      Хотите быть уверены в надежности своего Jetour?
    </p>
    <p className="font-semibold">Приезжайте в OLAMAVTO — мы всегда рады вас видеть!</p>
  </div>


         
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

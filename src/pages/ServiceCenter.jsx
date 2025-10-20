import React from "react";
import service1 from "../assets/service1.png"; 
import service2 from "../assets/service2.png"; 

export default function ServiceCenter() {
  return (
    <section className="bg-white text-black py-12">
      <div className="max-w-7xl mx-auto px-4 space-y-20">

        
        <div>
          <h2 className="text-red-600 font-semibold uppercase mb-4">
            Слесарный цех
          </h2>
          <div className="grid md:grid-cols-2 gap-10 bg-gray-50 rounded-3xl overflow-hidden shadow">
            
            <img
              src={service1}
              alt="Слесарный цех"
              className="w-full h-full object-cover"
            />

            
            <div className="flex flex-col justify-center space-y-6 p-6">
              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="text-2xl font-bold text-red-600 mb-2">
                  13 постов
                </h3>
                <p className="text-gray-700">
                  где опытные механики предоставляют широкий спектр услуг, включая техническое обслуживание, диагностику и ремонт основных узлов и систем автомобиля
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5 space-y-3">
                <div>
                  <p className="font-semibold">
                    Регулярное техническое обслуживание и замена расходных материалов
                  </p>
                  <p className="text-gray-700">
                    Периодическое техобслуживание необходимо для поддержания оптимальной работы вашего автомобиля и предотвращения непредвиденных поломок.
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    Диагностика и ремонт двигателя, трансмиссии и подвески
                  </p>
                  <p className="text-gray-700">
                    Наши опытные механики осуществляют всестороннюю диагностику и профессиональный ремонт узлов и систем автомобиля.
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    Замена и ремонт тормозных систем
                  </p>
                  <p className="text-gray-700">
                    Безопасность — наш приоритет. Мы осуществляем замену колодок, дисков и ремонт гидроусилителей тормозов.
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    Обслуживание и ремонт системы кондиционирования
                  </p>
                  <p className="text-gray-700">
                    Наши специалисты проводят диагностику и ремонт системы кондиционирования для комфортного вождения в любое время года.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div>
          <h2 className="text-red-600 font-semibold uppercase mb-4">
            Кузовной цех и детейлинг
          </h2>
          <div className="grid md:grid-cols-2 gap-10 bg-gray-50 rounded-3xl overflow-hidden shadow">
            
            <img
              src={service2}
              alt="Кузовной цех"
              className="w-full h-full object-cover"
            />

          
            <div className="flex flex-col justify-center space-y-6 p-6">
              <div className="bg-gray-100 rounded-2xl p-5 grid grid-cols-2 gap-3">
                <div>
                  <h3 className="text-red-600 font-bold">1 пост</h3>
                  <p className="text-gray-700">
                    для исправления геометрии кузова, чтобы ваш автомобиль всегда выглядел идеально
                  </p>
                </div>
                <div>
                  <h3 className="text-red-600 font-bold">2 поста</h3>
                  <p className="text-gray-700">
                    автомойки, чтобы ваш автомобиль был не только функциональным, но и блестящим
                  </p>
                </div>
                <div>
                  <h3 className="text-red-600 font-bold">5 постов</h3>
                  <p className="text-gray-700">
                    для арматурных работ, включая сварку и сборку/разборку автомобилей
                  </p>
                </div>
                <div>
                  <h3 className="text-red-600 font-bold">2 поста</h3>
                  <p className="text-gray-700">
                    для вакуумных работ — удаляем вмятины и дефекты кузова
                  </p>
                </div>
                <div>
                  <h3 className="text-red-600 font-bold">3 поста</h3>
                  <p className="text-gray-700">
                    универсальных поста, обеспечивающих ремонт кузова и детейлинг
                  </p>
                </div>
                <div>
                  <h3 className="text-red-600 font-bold">1 пост</h3>
                  <p className="text-gray-700">
                    окрасочно-сушильная камера для качественной покраски автомобиля
                  </p>
                </div>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-semibold mb-2">Что входит в кузовное обслуживание:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Ремонт кузовных повреждений различной сложности</li>
                  <li>Покраска автомобиля</li>
                  <li>Детейлинг</li>
                  <li>Тонировка автомобиля</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

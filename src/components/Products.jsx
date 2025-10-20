import { useState } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import mgcar from "../assets/mg-car.png";

export default function Products() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "" });

  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const text = `
🚗 Новая заявка из раздела "Продукты":
👤 Имя: ${formData.name}
📞 Телефон: ${formData.phone}
    `;

    try {
      const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text }),
      });

      if (res.ok) {
        alert("✅ Заявка успешно отправлена!");
        setFormData({ name: "", phone: "" });
        setIsModalOpen(false);
      } else {
        alert("❌ Ошибка при отправке. Попробуйте позже.");
      }
    } catch (error) {
      alert("❌ Ошибка соединения. Проверьте интернет.");
    }
  };

  return (
    <section className="w-full bg-gray-100 py-16 px-4">
      <div className="max-w-7xl mx-auto">
   
        <div className="text-center mb-12">
          <p className="text-sm text-red-500 uppercase font-semibold tracking-wide">
            продукты
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Акции от банков и автосалонов — авто с минимальной ставкой
          </h2>
        </div>

      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          <div className="bg-white rounded-2xl shadow p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Автокредит с MG Olamavto — просто и выгодно!
            </h3>
            <p className="text-gray-700 mb-3">
              Специальное предложение! Автокредит на MG с выгодными условиями в Olamavto!
            </p>
            <p className="text-gray-700 mb-3">
              Первоначальный взнос — от 20%.<br />
              Срок кредита — до 5 лет.<br />
              Ставка — от 24% годовых.
            </p>
            <p className="text-gray-700 mb-6">
              Не упустите шанс стать владельцем нового MG на особых условиях.
              Торопитесь! Оставьте заявку или позвоните по номеру 1312.
            </p>

            <div className="flex space-x-4">
              <button
                onClick={() => navigate("/mg-offer")}
                className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700"
              >
                Подробнее
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="border border-red-600 text-red-600 px-6 py-3 rounded-full font-semibold hover:bg-red-50"
              >
                Оставить заявку
              </button>
            </div>
          </div>

          
          <div className="rounded-2xl overflow-hidden shadow">
            <img src={mgcar} alt="MG Car" className="w-full h-full object-cover" />
          </div>
        </div>

      
      </div>

      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-[90%] max-w-[400px] relative shadow-lg">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X size={20} />
            </button>

            <h2 className="text-[20px] font-semibold mb-2 text-[#111]">
              Оставить заявку
            </h2>
            <p className="text-[#666] text-[14px] mb-6">
              Укажите свои данные, и мы свяжемся с вами в ближайшее время.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="w-full border border-[#ddd] rounded-lg p-3 text-[14px] text-[#111] placeholder:text-[#999] outline-none focus:border-[#E30613]"
              />
              <input
                type="tel"
                placeholder="Ваш номер телефона"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
                className="w-full border border-[#ddd] rounded-lg p-3 text-[14px] text-[#111] placeholder:text-[#999] outline-none focus:border-[#E30613]"
              />
              <button
                type="submit"
                className="w-full bg-[#E30613] text-white py-3 rounded-full font-medium hover:bg-[#c10511] transition"
              >
                Отправить заявку
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

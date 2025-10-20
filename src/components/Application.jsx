import { useState } from "react";
import { User, Phone, MapPin, Box, Car } from "lucide-react";
import trade from "../assets/trade.png"; 

export default function Application() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    brand: "",
    model: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

    const message = `
🚘 *Новая заявка Trade-In:*

👤 Имя: ${form.name}
📞 Телефон: ${form.phone}
📍 Город: ${form.city}
🚗 Бренд: ${form.brand}
🚙 Модель: ${form.model}
`;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: "Markdown",
          }),
        }
      );

      if (response.ok) {
        alert("✅ Заявка успешно отправлена!");
        setForm({
          name: "",
          phone: "",
          city: "",
          brand: "",
          model: "",
        });
      } else {
        alert("❌ Ошибка при отправке. Попробуйте позже.");
      }
    } catch (error) {
      alert("❌ Ошибка соединения с сервером Telegram.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-3 pt-6 pb-16">
        
        <div className="text-center">
          <span className="text-xs text-red-600 uppercase tracking-wider font-medium">
            Заявка на trade-in
          </span>
          <h2 className="mt-3 text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
            Почему обмен старого авто с нами — это лучшая идея?
          </h2>
        </div>

        
        <div className="grid md:grid-cols-2 gap-8 mt-8 items-start">
          
          <div>
            <img
              src={trade}
              alt="Автосалон"
              className="w-full h-146.5 object-cover rounded-2xl"
            />
          </div>

          
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md">
            <h3 className="text-lg font-semibold mb-3 text-black">
              Давайте оценим ваш авто прямо сейчас:
            </h3>
            <p className="text-gray-700 text-sm mb-6">
              Мы принимаем автомобили любых брендов в зачёт при покупке новых Chevrolet, Jetour,
              MG и Soueast. Вы получаете предварительную оценку онлайн, подтверждаете её на месте и
              выбираете новый автомобиль. Мы берём на себя оформление всех документов.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="flex items-center bg-gray-100 rounded-xl px-3 py-3 shadow-sm">
                <User className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  className="flex-1 outline-none text-sm text-black placeholder-gray-500 bg-transparent"
                  type="text"
                  placeholder="Ваше имя"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              
              <div className="flex items-center bg-gray-100 rounded-xl px-3 py-3 shadow-sm">
                <Phone className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  className="flex-1 outline-none text-sm text-black placeholder-gray-500 bg-transparent"
                  type="tel"
                  placeholder="+998 -- --- -- --"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              
              <div className="flex items-center bg-gray-100 rounded-xl px-3 py-3 shadow-sm">
                <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                <select
                  className="flex-1 outline-none text-sm text-black bg-transparent"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                >
                  <option value="">Выберите город</option>
                  <option>Ташкент</option>
                  <option>Самарканд</option>
                  <option>Бухара</option>
                </select>
              </div>

              
              <div className="flex items-center bg-gray-100 rounded-xl px-3 py-3 shadow-sm">
                <Box className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  className="flex-1 outline-none text-sm text-black placeholder-gray-500 bg-transparent"
                  type="text"
                  placeholder="Бренд вашего автомобиля"
                  name="brand"
                  value={form.brand}
                  onChange={handleChange}
                  required
                />
              </div>

              
              <div className="flex items-center bg-gray-100 rounded-xl px-3 py-3 shadow-sm">
                <Car className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  className="flex-1 outline-none text-sm text-black placeholder-gray-500 bg-transparent"
                  type="text"
                  placeholder="Модель"
                  name="model"
                  value={form.model}
                  onChange={handleChange}
                  required
                />
              </div>

              <p className="text-xs text-gray-500">
                Отправляя форму, я соглашаюсь с политикой конфиденциальности
              </p>

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 px-6 py-2 border border-black rounded-full hover:bg-black hover:text-white transition text-sm text-black"
                >{loading ? "Отправка..." : "Подать заявку"}
                  
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { X, User, Phone, MapPin } from "lucide-react";
import tradein from "../assets/tradein.png";

export default function Trade() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
  });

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
        setForm({ name: "", phone: "", city: "" });
        setIsOpen(false);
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
    <section className="w-full bg-[#1a1a1a] text-white px-3 relative">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="flex flex-col justify-center py-16 pl-4.5">
          <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-6">
            Пора на новое авто? <br />
            Меняем ваш <br />
            старый — быстро и честно
          </h2>
          <p className="text-gray-300 mb-8 max-w-md">
            Приезжаете на своём — уезжаете на новом. Мы честно оценим ваш авто
            и предложим выгодные условия.
          </p>
          <button
            onClick={() => setIsOpen(true)}
            className="bg-white text-black px-6 py-3 rounded-full font-semibold w-fit hover:bg-gray-200 transition"
          >
            Подать заявку
          </button>
        </div>

        <div className="relative w-full h-[600px] lg:h-auto mt-5 mb-5">
          <img
            src={tradein}
            alt="Автосалон"
            className="w-full h-185 object-cover rounded-lg"
          />
        </div>
      </div>

      
     {isOpen && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
    <div className="bg-[#f9fafb] rounded-2xl p-8 w-full max-w-[420px] relative shadow-2xl">
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
      >
        <X size={22} />
      </button>

      <h2 className="text-[20px] font-semibold text-[#111] mb-2">
        Свяжитесь с нами – мы всегда на связи!
      </h2>
      <p className="text-[#555] text-[14px] mb-6">
        Заполните форму, и наш специалист свяжется с вами в кратчайшие сроки.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="flex items-center bg-white border border-[#ddd] rounded-xl px-3">
          <User size={18} className="text-gray-500" />
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ваше имя"
            required
            className="w-full bg-transparent p-3 outline-none text-[14px] text-black placeholder:text-[#999]"
          />
        </div>

        
        <div className="flex items-center bg-white border border-[#ddd] rounded-xl px-3">
          <Phone size={18} className="text-gray-500" />
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+998 _ _  _ _ _  _ _  _ _"
            required
            className="w-full bg-transparent p-3 outline-none text-[14px] text-black placeholder:text-[#999]"
          />
        </div>

    
        <div className="flex items-center bg-white border border-[#ddd] rounded-xl px-3">
          <MapPin size={18} className="text-gray-500" />
          <select
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            className="w-full bg-transparent p-3 outline-none text-[14px] text-black"
          >
            <option value="" disabled>
              Выберите город
            </option>
            <option value="Ташкент">Ташкент</option>
            <option value="Самарканд">Самарканд</option>
            <option value="Бухара">Бухара</option>
            <option value="Наманган">Наманган</option>
          </select>
        </div>

        <p className="text-[12px] text-[#777] text-center leading-snug">
          Отправляя форму, я соглашаюсь с{" "}
          <a href="#" className="underline hover:text-[#E30613]">
            политикой конфиденциальности
          </a>
        </p>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#E30613] text-white py-3 rounded-full font-medium text-[15px] hover:bg-[#c10511] transition disabled:opacity-70"
        >
          {loading ? "Отправка..." : "Отправить"}
        </button>
      </form>
    </div>
  </div>
)}

    </section>
  );
}

import { useState, useEffect } from "react";
import { Phone, User, MapPin, Car } from "lucide-react";

export default function Credit() {
  const [price, setPrice] = useState(50000000);
  const [initial, setInitial] = useState(10000000);
  const [months, setMonths] = useState(36);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [initialPercent, setInitialPercent] = useState(0);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    brand: "",
    model: "",
  });

  const modelsByBrand = {
    Chevrolet: ["Malibu", "Cobalt", "Tracker", "Equinox"],
    MG: ["MG5", "MG6", "MG HS", "MG ZS"],
    Jetour: ["Jetour X70", "Jetour X90", "Jetour Dashing"],
    Soueast: ["Soueast DX7", "Soueast DX5", "Soueast A5"],
  };

  const calculatePayment = () => {
    const loanAmount = price - initial;
    const interestRate = 0.25 / 12;
    const payment =
      (loanAmount * interestRate) / (1 - Math.pow(1 + interestRate, -months));
    setMonthlyPayment(Math.round(payment));
    const percent = (initial / price) * 100;
    setInitialPercent(isNaN(percent) ? 0 : percent);
  };

  useEffect(() => {
    calculatePayment();
  }, [price, initial, months]);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, model: "" }));
  }, [formData.brand]);

const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.city || !formData.brand) {
      alert("❗ Пожалуйста, заполните все обязательные поля!");
      return;
    }

    const message = `
🚗 *Новая заявка на кредит:*

👤 Имя: ${formData.name}
📞 Телефон: ${formData.phone}
🏙️ Город: ${formData.city}
🚘 Авто: ${formData.brand} ${formData.model || ""}
💰 Стоимость: ${price.toLocaleString()} UZS
💵 Первоначальный взнос: ${initial.toLocaleString()} UZS (${initialPercent.toFixed(1)}%)
📆 Срок: ${months} мес
💸 Платёж: ${monthlyPayment.toLocaleString()} UZS/мес
`;

    try {
      setLoading(true);
      const response = await fetch(`/telegram/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      if (!response.ok) throw new Error("Network error");

      alert("✅ Заявка успешно отправлена! Мы скоро свяжемся с вами.");

      setFormData({
        name: "",
        phone: "",
        city: "",
        brand: "",
        model: "",
      });
    } catch (error) {
      alert("❌ Ошибка при отправке. Попробуйте позже.");
      console.error("Ошибка Telegram:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.startsWith("998")) value = value.slice(3);
    if (value.length > 9) value = value.slice(0, 9);

    const formatted = `+998 ${value.slice(0, 2)} ${value.slice(2, 5)} ${value.slice(
      5,
      7
    )} ${value.slice(7, 9)}`.trim();
    setFormData({ ...formData, phone: formatted });
  };

  return (
    <section className="w-full py-16 px-6 bg-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="bg-white p-6 rounded-2xl shadow text-gray-900">
          <h3 className="text-xl font-semibold mb-4">
            Быстрый расчет онлайн кредитного калькулятора
          </h3>
          <p className="text-gray-600 mb-6">
            Для точного одобрения заполните форму заявки
          </p>

         
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="Стоимость авто"
                className="flex-1 px-4 py-2 border rounded-lg text-gray-900"
              />
              <input
                type="number"
                value={initial}
                onChange={(e) => setInitial(Number(e.target.value))}
                placeholder="Первоначальный взнос"
                className="flex-1 px-4 py-2 border rounded-lg text-gray-900"
              />
              <span className="text-gray-700">UZS</span>
            </div>

            <p className="text-sm text-gray-500">
              Первоначальный взнос:{" "}
              <span className="font-semibold text-gray-800">
                {initialPercent.toFixed(1)}% от стоимости
              </span>
            </p>
          </div>

          
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            {[12, 24, 36, 48, 72].map((m) => (
              <button
                key={m}
                onClick={() => setMonths(m)}
                className={`px-3 py-1 rounded-full border text-sm transition ${
                  months === m
                    ? "bg-red-600 text-white border-red-600"
                    : "hover:bg-gray-100 text-gray-800"
                }`}
              >
                {m} мес
              </button>
            ))}
          </div>

          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Ежемесячный платеж</p>
              <p className="font-semibold text-lg text-gray-900">
                {monthlyPayment.toLocaleString()} UZS/мес
              </p>
            </div>
            <button
              onClick={() => alert("📞 Мы скоро вам перезвоним!")}
              className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
            >
              Перезвонить мне
            </button>
          </div>
        </div>

        
        <div className="bg-red-600 text-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-semibold mb-4">
            Свяжитесь с нами — мы всегда на связи!
          </h3>
          <p className="text-sm mb-6 text-white/90">
            Заполните форму, и наш специалист свяжется с вами в кратчайшие сроки.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            
            <div className="flex items-center bg-white/15 rounded-lg px-3">
              <User className="w-5 h-5 text-white/70" />
              <input
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="flex-1 bg-transparent px-3 py-2 outline-none text-white placeholder-white/70"
              />
            </div>

            <div className="flex items-center bg-white/15 rounded-lg px-3">
              <Phone className="w-5 h-5 text-white/70" />
              <input
                type="text"
                placeholder="+998 __ ___ __ __"
                value={formData.phone}
                onChange={handlePhoneChange}
                className="flex-1 bg-transparent px-3 py-2 outline-none text-white placeholder-white/70"
              />
            </div>

            
            <div className="flex items-center bg-white/15 rounded-lg px-3">
              <MapPin className="w-5 h-5 text-white/70" />
              <select
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className="flex-1 bg-transparent px-3 py-2 outline-none text-white"
              >
                <option value="">Выберите город</option>
                <option className="text-black">Ташкент</option>
                <option className="text-black">Самарканд</option>
                <option className="text-black">Бухара</option>
                <option className="text-black">Андижан</option>
              </select>
            </div>

            
            <div className="flex items-center bg-white/15 rounded-lg px-3">
              <Car className="w-5 h-5 text-white/70" />
              <select
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                className="flex-1 bg-transparent px-3 py-2 outline-none text-white"
              >
                <option value="">Выберите бренд</option>
                {Object.keys(modelsByBrand).map((brand) => (
                  <option key={brand} className="text-black">
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            
            <div className="flex items-center bg-white/15 rounded-lg px-3">
              <Car className="w-5 h-5 text-white/70" />
              <select
                value={formData.model}
                onChange={(e) =>
                  setFormData({ ...formData, model: e.target.value })
                }
                className="flex-1 bg-transparent px-3 py-2 outline-none text-white"
                disabled={!formData.brand}
              >
                <option value="">
                  {formData.brand
                    ? "Выберите модель"
                    : "Сначала выберите бренд"}
                </option>
                {formData.brand &&
                  modelsByBrand[formData.brand]?.map((model) => (
                    <option key={model} className="text-black">
                      {model}
                    </option>
                  ))}
              </select>
            </div>

            <p className="text-xs text-white/80">
              Отправляя форму, я соглашаюсь с политикой конфиденциальности
            </p>

            <button
              type="submit"
              disabled={loading}
              className={`w-full font-semibold py-3 rounded-lg transition ${
                loading
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                  : "bg-white text-red-600 hover:bg-gray-200"
              }`}
            >
              {loading ? "Отправка..." : "Отправить"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from "react";
import car from "../assets/car.png";

export default function CreditCalculator() {
  const [amount, setAmount] = useState(50000000); 
  const [downPayment, setDownPayment] = useState(10000000); 
  const [months, setMonths] = useState(12); 
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [loading, setLoading] = useState(false);

  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;


  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    brand: "",
    model: "",
  });


  const modelsByBrand = {
    Chevrolet: ["Malibu", "Onix", "Tracker", "Cobalt", "Damas", "Captiva"],
    Jetour: ["X50", "X70", "T2", "Dashing"],
    Soueast: ["S07", "S09"],
    MG: ["ZS", "MG5", "MG6", "HS"],
  };


  useEffect(() => {
    const payment = ((amount - downPayment) / months).toFixed(0);
    setMonthlyPayment(payment);
  }, [amount, downPayment, months]);


  useEffect(() => {
    setFormData((prev) => ({ ...prev, model: "" }));
  }, [formData.brand]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.city || !formData.brand) {
      alert("❗ Пожалуйста, заполните все обязательные поля!");
      return;
    }

    const message = `
🚗 *Новая заявка:*

👤 Имя: ${formData.name}
📞 Телефон: ${formData.phone}
🏙️ Город: ${formData.city}
🚘 Авто: ${formData.brand} ${formData.model || ""}
💰 Стоимость: ${amount.toLocaleString()} UZS
💵 Взнос: ${downPayment.toLocaleString()} UZS
📆 Срок: ${months} мес
💸 Платёж: ${Number(monthlyPayment).toLocaleString()} UZS/мес
    `;

    try {
      setLoading(true);
      const response = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: "Markdown",
          }),
        }
      );

      if (!response.ok) throw new Error("Ошибка отправки");

      alert("✅ Заявка успешно отправлена!");
      setFormData({ name: "", phone: "", city: "", brand: "", model: "" });
    } catch (error) {
      alert("❌ Не удалось отправить. Проверьте подключение.");
      console.error("Ошибка Telegram:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-white py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-sm text-red-500 uppercase font-semibold tracking-wide mb-2">
            Кредитный калькулятор
          </h2>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            Посчитайте свой ежемесячный платёж за несколько секунд
          </h3>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-6">
           
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="w-full">
                  <label className="block text-sm text-gray-600 mb-1">
                    Стоимость автомобиля
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div className="w-full">
                  <label className="block text-sm text-gray-600 mb-1">
                    Первоначальный взнос
                  </label>
                  <input
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>

             
              <div className="flex flex-wrap gap-2 mb-6">
                {[12, 24, 36, 48, 60, 72].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMonths(m)}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium ${
                      months === m
                        ? "bg-black text-white"
                        : "bg-white text-gray-700 border-gray-300"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              
              <div>
                <p className="text-gray-700 font-medium">Ежемесячный платёж</p>
                <p className="text-xl font-bold text-gray-900">
                  {Number(monthlyPayment).toLocaleString()} UZS/мес
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Данный расчёт носит информационный характер. Для точного
                  расчёта заполните форму ниже.
                </p>
              </div>
            </div>

            
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 p-3 text-gray-900"
                />
                <input
                  type="tel"
                  placeholder="+998 -- --- -- --"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 p-3 text-gray-900"
                />
                <select
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 p-3 text-gray-900"
                >
                  <option value="">Выберите город</option>
                  <option>Ташкент</option>
                  <option>Самарканд</option>
                  <option>Бухара</option>
                  <option>Андижан</option>
                </select>
                <select
                  value={formData.brand}
                  onChange={(e) =>
                    setFormData({ ...formData, brand: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 p-3 text-gray-900"
                >
                  <option value="">Выберите бренд</option>
                  {Object.keys(modelsByBrand).map((brand) => (
                    <option key={brand}>{brand}</option>
                  ))}
                </select>
                <select
                  value={formData.model}
                  onChange={(e) =>
                    setFormData({ ...formData, model: e.target.value })
                  }
                  disabled={!formData.brand}
                  className="w-full rounded-xl border border-gray-300 p-3 text-gray-900"
                >
                  <option value="">
                    {formData.brand
                      ? "Выберите модель"
                      : "Сначала выберите бренд"}
                  </option>
                  {formData.brand &&
                    modelsByBrand[formData.brand]?.map((model) => (
                      <option key={model}>{model}</option>
                    ))}
                </select>

                <p className="text-xs text-gray-500">
                  Отправляя форму, вы соглашаетесь с политикой
                  конфиденциальности.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full bg-black text-white rounded-xl py-3 font-medium hover:bg-gray-800 transition ${
                    loading ? "opacity-60 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Отправка..." : "Перезвонить мне"}
                </button>
              </form>
            </div>
          </div>

          
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img src={car} alt="Car" className="w-full h-188 object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

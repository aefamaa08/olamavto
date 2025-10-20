import { useState } from "react";
import { Mail, Instagram, Facebook, Send, X } from "lucide-react";
import footerLogo from "../assets/footer.svg";

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = `
📩 Новое сообщение с сайта OLAMAVTO:
👤 Имя: ${formData.name}
📞 Телефон: ${formData.phone}
💬 Сообщение: ${formData.message}
    `;

    try {
      const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
        }),
      });

      if (res.ok) {
        alert("✅ Сообщение успешно отправлено!");
        setFormData({ name: "", phone: "", message: "" });
        setIsModalOpen(false);
      } else {
        alert("❌ Ошибка при отправке. Попробуйте позже.");
      }
    } catch (error) {
      alert("❌ Ошибка соединения. Проверьте интернет.");
    }
  };

  return (
    <footer className="bg-[#F4F4F4] pt-[80px]">
      <div className="max-w-[1280px] mx-auto px-[48px] pb-[64px] grid grid-cols-1 md:grid-cols-2 gap-[64px]">
        
        
        <div>
          <div className="flex items-center mb-[24px]">
            <img src={footerLogo} alt="Olamavto" className="h-[28px] mr-[8px]" />
          </div>

          <div className="space-y-[16px] text-[#333333] text-[14px] leading-[22px]">
            <p>
              <span className="font-semibold">Адрес:</span> <br />
              Ташкент, ул. Эльбека, 61/3
            </p>
            <p>
              <span className="font-semibold">Телефон:</span> <br />
              +998 71 202 13 12
            </p>
            <p>
              <span className="font-semibold">Время работы:</span> <br />
              ПН–ВС 09:00 – 20:00
            </p>
          </div>
        </div>

        
        <div>
         
          <div className="grid grid-cols-3 gap-[48px] text-[#333333] text-[14px] mb-[40px]">
            <div className="space-y-[12px]">
              <p>Chevrolet</p>
              <p>Jetour</p>
              <p>Soueast</p>
              <p>MG</p>
            </div>
            <div className="space-y-[12px]">
              <p>Trade In</p>
              <p>Сервис</p>
              <p>Гарантия</p>
              <p>Спецпредложения</p>
              <p>Руководства по эксплуатации</p>
            </div>
            <div className="space-y-[12px]">
              <p>О компании</p>
              <p>Контакты</p>
            </div>
          </div>

          
          <div className="flex items-center flex-wrap gap-[16px]">
            
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-[8px] bg-[#E30613] text-white px-[24px] py-[12px] rounded-full text-[14px] font-medium hover:bg-[#c10511] transition"
            >
              <Mail size={18} /> Написать
            </button>

            
            <div className="flex gap-[12px] flex-wrap">
              <a
                href="https://www.instagram.com/olamavto_uz/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-[8px] bg-[#fff] text-[#333] px-[16px] py-[12px] rounded-full border border-[#ccc] hover:bg-[#f8f8f8] transition"
              >
                <Instagram size={20} />
                <span className="text-[14px]">Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/AvtosalonOLAMAVTO"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-[8px] bg-[#fff] text-[#333] px-[16px] py-[12px] rounded-full border border-[#ccc] hover:bg-[#f8f8f8] transition"
              >
                <Facebook size={20} />
                <span className="text-[14px]">Facebook</span>
              </a>

              <a
                href="https://t.me/olamavto_uz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-[8px] bg-[#fff] text-[#333] px-[16px] py-[12px] rounded-full border border-[#ccc] hover:bg-[#f8f8f8] transition"
              >
                <Send size={20} />
                <span className="text-[14px]">Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      
      <div className="max-w-[1280px] mx-auto px-[48px] pb-[40px] text-[12px] text-[#666666] leading-[20px]">
        Предложение не является публичной офертой. Сведения о ценах на продукцию бренда Chevrolet,
        содержащиеся на сайте, носят исключительно информационный характер. Указанные цены могут
        отличаться от действительных цен в зависимости от комплектации. Для получения подробной
        информации обращайтесь в офис компании Olamavto. Представленные изображения автомобилей могут
        отличаться от реализуемого. Приобретение продукции осуществляется в соответствии с условиями
        индивидуального договора купли-продажи.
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
        Напишите нам
      </h2>
      <p className="text-[#666] text-[14px] mb-6">
        Укажите свои данные, и мы свяжемся с вами в ближайшее время.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Ваше имя"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          className="w-full border border-[#ddd] rounded-lg p-3 text-[14px] text-[#111] placeholder:text-[#999] outline-none focus:border-[#E30613]"
        />
        <input
          type="tel"
          placeholder="Ваш номер телефона"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
          className="w-full border border-[#ddd] rounded-lg p-3 text-[14px] text-[#111] placeholder:text-[#999] outline-none focus:border-[#E30613]"
        />
        <textarea
          placeholder="Ваш вопрос или сообщение"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
          className="w-full border border-[#ddd] rounded-lg p-3 text-[14px] text-[#111] placeholder:text-[#999] outline-none h-[100px] resize-none focus:border-[#E30613]"
        />
        <button
          type="submit"
          className="w-full bg-[#E30613] text-white py-3 rounded-full font-medium hover:bg-[#c10511] transition"
        >
          Отправить сообщение
        </button>
      </form>
    </div>
  </div>
)}


         
    </footer>
  );
}

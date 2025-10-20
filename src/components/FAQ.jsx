import { Plus, X } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      question: "Как узнать, сколько стоит мой автомобиль по программе Trade-in?",
      answer:
        "Оценка стоимости проводится нашими экспертами после осмотра вашего автомобиля. Вы можете также отправить заявку онлайн и получить предварительный расчёт.",
    },
    {
      question: "Какой автомобиль можно сдать по Trade-in?",
      answer:
        "Вы можете сдать автомобиль любой марки и модели, при условии, что он находится в исправном состоянии и имеет необходимые документы.",
    },
    {
      question:
        "Можно ли использовать программу Trade-in, если я не планирую покупать новый автомобиль у вас?",
      answer:
        "Да, вы можете продать свой автомобиль по программе Trade-in без обязательства покупки нового у нас.",
    },
    {
      question: "Как быстро я могу обменять автомобиль?",
      answer:
        "Процесс обмена занимает от 1 до 2 рабочих дней после проведения диагностики и оценки автомобиля.",
    },
    {
      question: "Какие документы нужны для обмена автомобиля?",
      answer:
        "Необходимы паспорт, техпаспорт автомобиля, ПТС (если есть) и доверенность, если владелец не присутствует лично.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
       
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl font-bold mb-4 text-gray-600">FAQ</h3>
          <p className="text-gray-600 mb-6">
            Не нашли нужную информацию? Вот ответы на самые частые вопросы о программе
            Trade-in — быстро, по делу и без лишнего.
          </p>
          <button className="px-6 py-3 border border-black rounded-full font-medium hover:bg-black hover:text-white transition text-gray-600">
            Перезвонить мне
          </button>
        </div>

        
        <div className="md:col-span-2 flex flex-col space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-50"
              >
                <span className="text-gray-800 font-medium text-left">
                  {item.question}
                </span>
                {openIndex === index ? (
                  <X className="w-5 h-5 text-gray-500" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-500" />
                )}
              </button>

              
              <div
                className={`transition-all duration-300 ${
                  openIndex === index
                    ? "max-h-40 opacity-100 px-6 pb-4"
                    : "max-h-0 opacity-0 px-6"
                } overflow-hidden`}
              >
                <p className="text-gray-600 text-sm">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

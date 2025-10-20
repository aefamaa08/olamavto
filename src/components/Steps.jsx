import { FileText, PhoneCall, CheckCircle, Key } from "lucide-react";

export default function Steps() {
  const steps = [
    { icon: <FileText className="w-6 h-6" />, text: "Заполните данные в форме на сайте" },
    { icon: <PhoneCall className="w-6 h-6" />, text: "Наш специалист свяжется с вами для уточнения деталей" },
    { icon: <CheckCircle className="w-6 h-6" />, text: "Вы получите точное решение по кредиту" },
    { icon: <Key className="w-6 h-6" />, text: "Приезжайте за своим новым автомобилем" },
  ];

  return (
    <section className="w-full bg-gray-50 py-14 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow p-8">
        <h2 className="text-center text-lg md:text-xl font-semibold text-gray-900 mb-10">
          Всего несколько шагов до автомобиля вашей мечты
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-3">
              <div className="p-3 bg-gray-100 rounded-full">{step.icon}</div>
              <p className="text-sm text-gray-700">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

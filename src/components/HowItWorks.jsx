import { Edit, FileText, Search, Car, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-12">Как это работает?</h3>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 px-6 md:px-0">
         
          <div className="flex flex-col items-center justify-center bg-gray-100 rounded-xl w-[200px] h-[100px]">
            <Edit size={28} className="text-gray-700 mb-2" />
            <p className="text-gray-700 text-sm font-medium">Заполните заявку</p>
          </div>

        
          <ArrowRight className="hidden md:block text-gray-400" size={28} />

          
          <div className="flex flex-col items-center justify-center bg-gray-100 rounded-xl w-[200px] h-[100px]">
            <FileText size={28} className="text-gray-700 mb-2" />
            <p className="text-gray-700 text-sm font-medium">Получите оценку</p>
          </div>

        
          <ArrowRight className="hidden md:block text-gray-400" size={28} />

         
          <div className="flex flex-col items-center justify-center bg-gray-100 rounded-xl w-[200px] h-[100px]">
            <Search size={28} className="text-gray-700 mb-2" />
            <p className="text-gray-700 text-sm font-medium">Приезжайте на осмотр</p>
          </div>

          
          <ArrowRight className="hidden md:block text-gray-400" size={28} />

          
          <div className="flex flex-col items-center justify-center bg-red-600 rounded-xl w-[200px] h-[100px] text-white">
            <Car size={28} className="mb-2" />
            <p className="text-sm font-medium">Выбирайте новый авто</p>
          </div>
        </div>
      </div>
    </section>
  );
}

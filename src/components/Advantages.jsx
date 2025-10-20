import { Wallet, Clock, ThumbsUp, Car } from "lucide-react";

export default function Advantages() {
  return (
    <section className="w-full bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-3 grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200 rounded-2xl bg-white shadow">
        
        
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <Wallet className="w-6 h-6 mb-3 text-gray-700" />
          <p className="text-sm font-medium text-gray-800">Доплата только за разницу</p>
        </div>

        
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <Clock className="w-6 h-6 mb-3 text-gray-700" />
          <p className="text-sm font-medium text-gray-800">Честная оценка за 15 минут</p>
        </div>

        
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <ThumbsUp className="w-6 h-6 mb-3 text-gray-700" />
          <p className="text-sm font-medium text-gray-800">Никакой головной боли с продажей</p>
        </div>

        
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <Car className="w-6 h-6 mb-3 text-gray-700" />
          <p className="text-sm font-medium text-gray-800">Любой авто подходит</p>
        </div>
      </div>
    </section>
  );
}

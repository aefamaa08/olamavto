import creditImg from "../assets/credit.png"; 

export default function CreditAvto() {
  return (
    <section className="w-full bg-white text-black pt-24 lg:pt-28">
      
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Кредитование новых автомобилей
        </h2>
        <p className="text-gray-600">
          Удобные условия, быстрое одобрение и никаких сложностей — оформляйте и
          забирайте ваш автомобиль уже сегодня.
        </p>
      </div>

     
      <div className="w-full mt-8">
        <img
          src={creditImg}
          alt="Кредит авто"
          className="w-full h-[400px] md:h-[500px] object-cover rounded-lg"
        />
      </div>

      
      <div className="bg-gray-100 py-12 px-4 lg:px-12 mt-8 rounded-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         
          <div>
            <h3 className="text-2xl font-bold mb-6">
              Условия, которые работают в вашу пользу
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-green-500 text-lg">✔</span>
                7 500+ автомобилей уже куплено в кредит
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-500 text-lg">✔</span>
                85% одобрений с первой заявки
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-500 text-lg">✔</span>
                До 12 минут на рассмотрение заявки
              </li>
            </ul>
          </div>

         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-semibold mb-2">Ставка от 0% годовых</h4>
              <p className="text-sm text-gray-600">
                Ставка от 0% годовых — это честные условия с прозрачными
                расходами. Мы предлагаем наиболее выгодные проценты без скрытых
                платежей.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-semibold mb-2">КАСКО — по желанию</h4>
              <p className="text-sm text-gray-600">
                КАСКО не является обязательным, и вы решаете, нужно ли оно. Мы
                поможем оформить полис быстро и без лишних вопросов.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-semibold mb-2">Срок кредита — до 7 лет</h4>
              <p className="text-sm text-gray-600">
                Выберите срок кредита от 1 до 7 лет. Это даст вам гибкость:
                можно снизить ежемесячные платежи, выбрав более длительный срок.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-semibold mb-2">
                Первоначальный взнос — от 10%
              </h4>
              <p className="text-sm text-gray-600">
                Нет накоплений? Не беда! Оформить кредит можно с минимальным
                первоначальным взносом. Мы предлагаем гибкие условия для разных
                ситуаций.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

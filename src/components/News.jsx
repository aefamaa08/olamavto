import qr from "../assets/qr.svg";

export default function News() {
  return (
    <section className="bg-[#F4F4F4] pt-[80px] pb-[80px]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 rounded-[20px] overflow-hidden">
        
      
        <div className="bg-white px-[48px] py-[64px] flex flex-col justify-center text-black">
          <h2 className="text-[28px] font-bold mb-[16px] leading-[36px] text-black">
            Подписывайся на наш Telegram канал!
          </h2>
          <p className="text-[#444444] text-[16px] mb-[32px] leading-[24px]">
            Не пропусти самые выгодные акционные предложения текущего сезона
          </p>

          
          <a
            href="https://t.me/olamavto_uz"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[240px] h-[70px] bg-white text-[#E30613] border-2 border-[#E30613] rounded-[40px] font-medium text-[18px] flex items-center justify-center transition hover:bg-[#E30613] hover:text-white"
            aria-label="Подписаться на Telegram"
          >
            Подписаться
          </a>
        </div>

        
        <div className="bg-black text-white px-[48px] py-[64px] flex items-center">
          <div className="flex items-center gap-[32px] w-full">
            
           
            <div className="flex flex-col items-center text-center flex-shrink-0">
              <img
                src={qr}
                alt="QR"
                className="w-[160px] h-[160px] mb-[16px]"
              />
              <h3 className="text-[20px] font-semibold">olamavto.uz</h3>
              <p className="text-[#A1A1A1] text-[14px]">5 192 подписчиков</p>
            </div>

            
            <div className="text-left flex-1">
              <p className="text-[14px] leading-[22px]">
                Автосалон с программой trade-in <br />
                Поменять автомобиль за 1 час <br />
                Сервисный центр <br />
                город Ташкент, улица Эльбека, 61/3
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

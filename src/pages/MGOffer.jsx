import mgBanner from "../assets/mg-banner.png"; 
export default function MGOffer() {
  return (
    <section className="w-full bg-white">
    
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="rounded-3xl overflow-hidden ">
          <img
            src={mgBanner}
            alt="MG Offer"
            className="w-full h-150 object-cover rounded-2xl mb-10 mt-10"
          />
        </div>

    

      
        <h1 className="text-[22px] md:text-[26px] font-bold text-center text-[#111] mt-8 mb-6">
          Автокредит с MG Olamavto — просто и выгодно
        </h1>

        
        <div className="max-w-2xl mx-auto bg-gray-100 rounded-2xl p-4 md:p-6 text-center text-gray-700 text-[15px] leading-relaxed">
          Не упустите шанс стать владельцем нового MG на особых условиях.
          Торопитесь! Оставьте заявку или позвоните по номеру <b>1312</b>.
        </div>
      </div>
    </section>
  );
}

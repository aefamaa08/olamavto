import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  Send,
  Map,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

import Dealer1 from "../assets/Dealer.png";
import Dealer2 from "../assets/Dealer2.webp";
import Dealer3 from "../assets/Dealer3.png";
import Dealer4 from "../assets/Dealer4.png";

export default function DealerCenter() {
  const images = [Dealer1, Dealer2, Dealer3, Dealer4];
  const [activeIndex, setActiveIndex] = useState(1);

  const upBtnRef = useRef(null);
  const downBtnRef = useRef(null);
  const swiperRef = useRef(null);


  const [navPrev, setNavPrev] = useState(null);
  const [navNext, setNavNext] = useState(null);


  useEffect(() => {
    setNavPrev(upBtnRef.current);
    setNavNext(downBtnRef.current);
  }, []);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || !navPrev || !navNext) return;


    swiper.params.navigation.prevEl = navPrev;
    swiper.params.navigation.nextEl = navNext;


    try {
      if (swiper.navigation) {
        swiper.navigation.destroy();
        swiper.navigation.init();
        swiper.navigation.update();
      }
    } catch (err) {
      
    }
  }, [navPrev, navNext]);

  return (
    <section className="w-full bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-8">
          <p className="text-red-600 text-sm font-semibold uppercase">Дилерский центр</p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Качественный сервис по продаже, покупке и обслуживанию авто
          </h2>
        </div>

       
        <div className="relative rounded-2xl overflow-hidden shadow-lg mb-8">
          <Swiper
            direction="vertical"
            effect="fade"
            modules={[Navigation, EffectFade]}
            navigation={{ prevEl: navPrev, nextEl: navNext }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            allowTouchMove={false} 
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex + 1)}
            slidesPerView={1}
            speed={600}
            className="h-[450px]"
          >
            {images.map((img, i) => (
              <SwiperSlide key={i}>
                <img src={img} alt={`Дилерский центр ${i + 1}`} className="w-full h-[450px] object-cover" />
              </SwiperSlide>
            ))}
          </Swiper>

          
          <div className="absolute inset-y-0 right-4 z-30 flex flex-col items-center justify-center space-y-2 pointer-events-none text-center">
            
            <button
              ref={upBtnRef}
              aria-label="slide up"
              className="pointer-events-auto bg-white/85 hover:bg-white p-2 rounded-full shadow transition focus:outline-none mr-1.5"
              type="button"
            >
              <ChevronUp className="w-5 h-5 text-gray-800" />
            </button>

           
            <div className="bg-white/85 text-gray-800 text-sm font-medium rounded-full px-3 py-1 shadow pointer-events-none mr-1">
              {activeIndex}/{images.length}
            </div>

            
            <button
              ref={downBtnRef}
              aria-label="slide down"
              className="pointer-events-auto bg-white/85 hover:bg-white p-2 rounded-full shadow transition focus:outline-none mr-1.5"
              type="button"
            >
              <ChevronDown className="w-5 h-5 text-gray-800" />
            </button>
          </div>
        </div>

        
        <div className="bg-white rounded-2xl shadow-md p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Теплая атмосфера и первоклассные автомобили в нашем ДЦ</h3>
            <p className="text-gray-600 mb-4">В нашем дилерском центре вы найдете широкий выбор автомобилей и дружелюбную атмосферу.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-700">
            <div className="flex items-start space-x-2">
              <MapPin className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="font-medium">Адрес</p>
                <p className="text-gray-600">Ташкент, ул. Эльбека, 61/3</p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Phone className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="font-medium">Телефон</p>
                <p className="text-gray-600">+998 71 202 13 12</p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Clock className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="font-medium">Время работы</p>
                <p className="text-gray-600">ПН-ВС 09:00 - 20:00</p>
              </div>
            </div>

            <div className="sm:col-span-3 flex flex-wrap items-center gap-2">
              <a href="https://2gis.uz/tashkent/firm/70000001060619456" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <Map className="w-5 h-5 text-green-600" /><span>2GIS</span>
              </a>

              <a href="https://www.instagram.com/olamavto_uz/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <Instagram className="w-5 h-5 text-pink-500" /><span>Instagram</span>
              </a>

              <a href="https://www.facebook.com/AvtosalonOLAMAVTO" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <Facebook className="w-5 h-5 text-blue-600" /><span>Facebook</span>
              </a>

              <a href="https://t.me/olamavto_uz" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <Send className="w-5 h-5 text-sky-500" /><span>Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { ChevronUp, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


import heroBuilder from "../assets/hero-builder.jpg";
import heroTracker from "../assets/hero-tracker.jpg";


import chevrolet from "../assets/chevrolet.png";
import jetour from "../assets/jetourh.png";
import soueast from "../assets/sh.svg";
import mg from "../assets/mgh.svg";


import malibu from "../assets/cars/malibu.png";
import tracker from "../assets/cars/tracker.png";
import onix from "../assets/cars/onix.png";
import damas from "../assets/cars/damas.png";
import cobalt from "../assets/cars/cobalt.png";
import captiva from "../assets/cars/captiva.png";
import jetourX50 from "../assets/cars/jetour-x50.png";
import jetourX70 from "../assets/cars/jetour-x70.png";
import jetourT2 from "../assets/cars/jetour-t2.png";
import jetourDashing from "../assets/cars/jetour-dashing.png";
import soueastS07 from "../assets/cars/soueast-s07.png";
import soueastS09 from "../assets/cars/soueast-s09.png";
import mgZS from "../assets/cars/mg-zs.png";

export default function Hero() {
  const slides = [
    {
      img: heroBuilder,
      text: "Olamavto — официальный дилер автомобильных брендов Chevrolet, MG, Jetour и Soueast.",
    },
    {
      img: heroTracker,
      text: "Приобретайте Chevrolet Tracker от 0% годовых с первоначальным взносом от 30%.",
    },
  ];

 
  const brands = [
    {
      name: "Chevrolet",
      logo: chevrolet,
      size: "h-10",
      models: [
        { name: "Malibu XL", img: malibu },
        { name: "Tracker", img: tracker },
        { name: "Onix", img: onix },
        { name: "Damas", img: damas },
        { name: "Cobalt", img: cobalt },
        { name: "Captiva", img: captiva },
      ],
    },
    {
      name: "Jetour",
      logo: jetour,
      size: "w-30",
      models: [
        { name: "X50", img: jetourX50 },
        { name: "X70", img: jetourX70 },
        { name: "T2", img: jetourT2 },
        { name: "Dashing", img: jetourDashing },
      ],
    },
    {
      name: "Soueast",
      logo: soueast,
      size: "h-",
      models: [
        { name: "S07", img: soueastS07 },
        { name: "S09", img: soueastS09 },
      ],
    },
    {
      name: "MG",
      logo: mg,
      size: "h-9",
      models: [{ name: "ZS", img: mgZS }],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(1);
  const [hoveredBrand, setHoveredBrand] = useState(null);
  const [hoveredModelImg, setHoveredModelImg] = useState(null);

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
    } catch {}
  }, [navPrev, navNext]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".brand-panel") && !e.target.closest(".brand-logo")) {
        setHoveredBrand(null);
        setHoveredModelImg(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleBrandClick = (brand) => {
    setHoveredBrand(brand);
    setHoveredModelImg(brand.models[0]?.img || null);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      
      <Swiper
        direction="vertical"
        effect="fade"
        modules={[Navigation, EffectFade, Autoplay]}
        slidesPerView={1}
        speed={700}
        allowTouchMove={false}
        navigation={{ prevEl: navPrev, nextEl: navNext }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex + 1)}
        className="h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-screen w-full">
              <img
                src={slide.img}
                alt={`Hero slide ${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 h-full flex flex-col justify-center px-6">
                <p className="text-white text-2xl font-medium max-w-lg">
                  {slide.text}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      
      <AnimatePresence>
        {hoveredBrand && (
          <motion.div
            key={hoveredBrand.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="brand-panel absolute bottom-[140px] left-1/2 -translate-x-1/2 z-30 
                       bg-white/80 backdrop-blur-2xl rounded-3xl px-8 py-6 
                       flex items-center justify-between w-[55%] 
                       shadow-[0_8px_30px_rgba(0,0,0,0.25)] border border-white/40"
          >
            <div
              className={`grid gap-3 justify-center ${
                hoveredBrand.models.length > 4
                  ? "grid-cols-4 grid-rows-2"
                  : `grid-cols-${hoveredBrand.models.length}`
              }`}
            >
              {hoveredBrand.models.map((m, i) => (
                <motion.button
                  key={i}
                  onMouseEnter={() => setHoveredModelImg(m.img)}
                  whileHover={{ scale: 1.05 }}
                  className={`px-4 py-2 rounded-full text-sm font-medium shadow transition-all duration-200 ${
                    hoveredModelImg === m.img
                      ? "bg-red-600 text-white"
                      : "bg-white text-gray-800 hover:bg-red-600 hover:text-white"
                  }`}
                >
                  {m.name}
                </motion.button>
              ))}
            </div>

            <motion.div
              className="w-72 h-44 flex justify-center items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: hoveredModelImg ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {hoveredModelImg && (
                <img
                  src={hoveredModelImg}
                  alt="model"
                  className="h-36 object-contain transition-all duration-300"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

     
      <div className="absolute inset-y-0 right-4 z-30 flex flex-col items-center justify-center space-y-2 pointer-events-none text-center">
        <button
          ref={upBtnRef}
          type="button"
          aria-label="slide up"
          className="pointer-events-auto bg-white/85 hover:bg-white p-2 rounded-full shadow transition focus:outline-none"
        >
          <ChevronUp className="w-5 h-5 text-gray-800" />
        </button>
        <div className="bg-white/85 text-gray-800 text-sm font-medium rounded-full px-3 py-1 shadow pointer-events-none">
          {activeIndex}/{slides.length}
        </div>
        <button
          ref={downBtnRef}
          type="button"
          aria-label="slide down"
          className="pointer-events-auto bg-white/85 hover:bg-white p-2 rounded-full shadow transition focus:outline-none"
        >
          <ChevronDown className="w-5 h-5 text-gray-800" />
        </button>
      </div>

      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 w-250 flex justify-center">
        <div className="flex items-center justify-between space-x-16 w-[85%] 
                        bg-gradient-to-r from-white/70 via-white/50 to-white/70 
                        backdrop-blur-xl px-14 py-5 rounded-3xl shadow-2xl 
                        border border-white/30 h-25"> 
          {brands.map((brand, i) => (
            <motion.img
              key={i}
              src={brand.logo}
              alt={brand.name}
              onClick={() => handleBrandClick(brand)}
              whileHover={{ scale: 1.15 }}
              transition={{ duration: 0.25 }}
              className={`brand-logo ${brand.size} object-contain cursor-pointer transition-all duration-300 ${
                hoveredBrand?.name === brand.name
                  ? "opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                  : "opacity-70 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

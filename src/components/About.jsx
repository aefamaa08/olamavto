import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom"; 
import first from "../assets/first.png"
import second from "../assets/second.png"
import third from "../assets/third.png"
import four from "../assets/four.png"
import five from "../assets/five.png"
import six from "../assets/six.png"
import seven from "../assets/seven.png"
import eight from "../assets/eight.png"
import nine from "../assets/nine.png"
export default function About() {
  const offers = [
    {
      title: "Подарите себе комфорт — Jetour X50 за выгодной ценой",
      text: "Стильный и современный кроссовер Jetour X50 — это гармония дизайна, технологий и доступности.",
      img: first,
      link: "/specialoffers/jetour-x50",
    },
    {
      title: "Chevrolet Tracker, Onix и Damas от 0%",
      text: "Теперь выбрать свой Chevrolet стало проще: процентная ставка от 0% и выгодные условия покупки.",
      img: second,
      link: "/specialoffers/tracker",
    },
    {
      title: "Современный и стильный кроссовер MG — уже доступен!",
      text: "Комфортный салон, динамичный дизайн и современные технологии — всё, что нужно для уверенной езды.",
      img: third,
      link: "/specialoffers/mg",
    },
    {
      title: "Jetour X70 — стильный кроссовер на каждый день",
      text: "Современный и надёжный Jetour X70 уже ждёт вас в официальном дилерском центре Olamavto.",
      img: four,
      link: "/specialoffers/jetour-x70",
    },
    {
      title: "Открой новый MG ZS — с панорамной крышей",
      text: "Стильный, практичный и экономичный — MG ZS с рассрочкой от 0%, без переплаты и лишних затрат.",
      img: five,
      link: "/specialoffers/mg-zs",
    },
    {
      title: "На каждый день, на долгие годы — твой Chevrolet Onix",
      text: "Стильный Onix теперь доступен по условиям, которые сложно пропустить. Успей воспользоваться!",
      img: six,
      link: "/specialoffers/onix",
    },
    {
      title: "Надёжный выбор без переплат — Chevrolet Tracker",
      text: "Ваш любимый Chevrolet Tracker — теперь с гибкими условиями покупки и выгодными акциями.",
      img: seven,
      link: "/specialoffers/trackerh",
    },
    {
      title: "Jetour T2 от 128 млн сум в рассрочку",
      text: "Мощный и надёжный внедорожник Jetour T2 уже в Olamavto. Успей выбрать выгодные условия.",
      img: eight,
      link: "/specialoffers/jetour-t2",
    },
    {
      title: "Просторный, солидный, твой — Jetour S09 ждёт",
      text: "Современный дизайн, высокая проходимость и надёжность — всё в новом Jetour S09.",
      img: nine,
      link: "/specialoffers/jetour-s09",
    },
  ];

  return (
    <section className="w-full bg-[#f2f4f7] text-black py-16 px-4 md:px-10">
      <div className="w-full max-w-[1600px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
          Специальные предложения
        </h2>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <Link
              to={offer.link}
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 block"
            >
             
              <div className="w-full h-56 md:h-60 bg-gray-100 overflow-hidden">
                <img
                  src={offer.img}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              
              <div className="p-5 flex flex-col justify-between h-[180px]">
                <h3 className="text-base md:text-lg font-semibold mb-2 line-clamp-2">
                  {offer.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {offer.text}
                </p>
                <ArrowRight className="text-gray-800 w-5 h-5 mt-auto group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

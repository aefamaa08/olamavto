import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";


import malibuImg from "../assets/malibu.png";
import trackerImg from "../assets/tracker.png";
import onixImg from "../assets/onix.png";
import damasImg from "../assets/damas.png";
import cobaltImg from "../assets/cobalt.png";
import captivaImg from "../assets/captiva.png";

import jetourX50 from "../assets/jetour-x50.png";
import jetourX70 from "../assets/jetour-x70.png";
import jetourT2 from "../assets/jetour-t2.png";
import jetourDashing from "../assets/jetour-dashing.png";

import soueastS07 from "../assets/soueast-s07.png";
import soueastS09 from "../assets/soueast-s09.png";

import mgZS from "../assets/mg-zs.png";

const brands = [
  {
    name: "Chevrolet",
    models: [
      {
        name: "Malibu",
        price: "от 320 000 000 UZS",
        image: malibuImg,
        description:
          "Chevrolet Malibu — элегантный и комфортный седан бизнес-класса, объединяющий стиль, мощность и технологии. Подходит как для города, так и для длительных поездок.",
      },
      {
        name: "Tracker",
        price: "от 260 000 000 UZS",
        image: trackerImg,
        description:
          "Chevrolet Tracker — компактный, но вместительный кроссовер, созданный для активных людей. Оснащён современными системами безопасности и экономичным двигателем.",
      },
      {
        name: "Onix",
        price: "от 240 000 000 UZS",
        image: onixImg,
        description:
          "Chevrolet Onix — стильный городской седан с современным интерьером, высокой экономичностью и технологиями для безопасного вождения.",
      },
      {
        name: "Damas",
        price: "от 110 000 000 UZS",
        image: damasImg,
        description:
          "Chevrolet Damas — практичный и надёжный микроавтобус, идеально подходящий для бизнеса и перевозок по городу.",
      },
      {
        name: "Cobalt",
        price: "от 150 000 000 UZS",
        image: cobaltImg,
        description:
          "Chevrolet Cobalt — надёжный седан для ежедневных поездок. Отличается низким расходом топлива и простым обслуживанием.",
      },
      {
        name: "Captiva",
        price: "от 330 000 000 UZS",
        image: captivaImg,
        description:
          "Chevrolet Captiva — просторный SUV с мощным двигателем и продуманным комфортом. Идеален для семьи и путешествий.",
      },
    ],
  },
  {
    name: "Jetour",
    models: [
      {
        name: "X50",
        price: "от 280 000 000 UZS",
        image: jetourX50,
        description:
          "Jetour X50 — современный кроссовер с элегантным дизайном и высоким уровнем технологий. Отличный баланс между комфортом и динамикой.",
      },
      {
        name: "X70",
        price: "от 310 000 000 UZS",
        image: jetourX70,
        description:
          "Jetour X70 — просторный SUV, созданный для больших семей и дальних путешествий. Максимальный комфорт и стиль.",
      },
      {
        name: "T2",
        price: "от 345 000 000 UZS",
        image: jetourT2,
        description:
          "Jetour T2 — премиальный внедорожник, сочетающий современные технологии и мощный двигатель. Для тех, кто любит приключения.",
      },
      {
        name: "Dashing",
        price: "от 360 000 000 UZS",
        image: jetourDashing,
        description:
          "Jetour Dashing — спортивный кроссовер с динамичным дизайном, инновационным интерьером и мощной производительностью.",
      },
    ],
  },
  {
    name: "Soueast",
    models: [
      {
        name: "S07",
        price: "от 220 000 000 UZS",
        image: soueastS07,
        description:
          "Soueast S07 — стильный кроссовер для города с высокой посадкой, экономичным расходом и надежной подвеской.",
      },
      {
        name: "S09",
        price: "от 250 000 000 UZS",
        image: soueastS09,
        description:
          "Soueast S09 — современный SUV с улучшенной управляемостью и отличным уровнем безопасности.",
      },
    ],
  },
  {
    name: "MG",
    models: [
      {
        name: "ZS",
        price: "от 400 000 000 UZS",
        image: mgZS,
        description:
          "MG ZS — британский кроссовер, сочетающий стиль, качество сборки и современные технологии.",
      },
    ],
  },
];

export default function ModelPage() {
  const { modelName } = useParams();

  const brand = brands.find((b) =>
    b.models.some((m) => m.name.toLowerCase() === modelName.toLowerCase())
  );
  const model = brand?.models.find(
    (m) => m.name.toLowerCase() === modelName.toLowerCase()
  );

  if (!model) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-white text-gray-600">
        Модель <span className="font-semibold mx-1">{modelName}</span> не найдена 😕
      </div>
    );
  }

  return (
    <motion.div
      className="w-full min-h bg-white text-gray-800"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        <Link
          to={`/brands/${brand.name}`}
          className="text-red-600 hover:text-red-700 transition mb-8 inline-block"
        >
          ← Назад к {brand.name}
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.img
            src={model.image}
            alt={model.name}
            className="w-full rounded-3xl shadow-lg object-contain bg-white border border-gray-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          />

          <div>
            <h1 className="text-4xl font-bold mb-4">{model.name}</h1>
            <p className="text-gray-600 text-lg mb-4">{brand.name}</p>
            <p className="text-red-600 font-semibold text-xl mb-6">
              {model.price}
            </p>
            <p className="text-gray-700 leading-relaxed mb-8 text-lg">
              {model.description}
            </p>

              
          </div>
        </div>
      </div>
    </motion.div>
  );
}

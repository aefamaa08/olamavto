import { useState, useEffect, useRef } from "react";
import { Globe, Send } from "lucide-react";
import { Link } from "react-router-dom";
import logoOlamavto from "../assets/logo-olamavto.png";
import DropDown from "./DropDown";
import Owners from "./Owners";

export default function Navbar({ onScrollToCredit }) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showOwners, setShowOwners] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isOverlayActive = showDropdown || showOwners;

  return (
    <>
      {isOverlayActive && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => {
            setShowDropdown(false);
            setShowOwners(false);
          }}
        >
          <div className="absolute top-0 left-0 w-full h-[90px] bg-black/60" />
        </div>
      )}

      <header className="w-full fixed top-0 left-0 z-50 bg-gradient-to-b from-black/50 to-transparent">
        <div className="relative w-full flex items-center justify-between px-6 py-3">
          <nav className="flex space-x-6 text-white text-sm font-medium relative">
            <button
              onClick={() => setShowDropdown((prev) => !prev)}
              className="hover:opacity-80"
            >
              Бренды
            </button>

            <Link to="/tradein" className="hover:opacity-80">
              Trade In
            </Link>
            <Link to="/specialoffers" className="hover:opacity-80">
              Спецпредложения
            </Link>
            <Link to="/credit" className="hover:opacity-80">
              Кредитование
            </Link>

            <button
              onClick={() => setShowOwners(true)}
              className="hover:opacity-80"
            >
              Владельцам
            </button>

            {showDropdown && (
              <div ref={dropdownRef}>
                <DropDown
                  isVisible={showDropdown}
                  onClose={() => setShowDropdown(false)}
                />
              </div>
            )}
          </nav>

          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Link to="/">
              <img
                src={logoOlamavto}
                alt="Olamavto"
                className="w-40 cursor-pointer hover:opacity-80 transition"
              />
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onScrollToCredit}
              className="bg-white text-black text-xs px-4 py-2 rounded-full font-semibold hover:bg-gray-200 transition"
            >
              Записаться на тест драйв
            </button>

            <a
              href="https://t.me/olamavto_uz"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition inline-flex items-center justify-center"
            >
              <Send className="w-4 h-4 text-white" />
            </a>

            <a
              href="https://olamavto.uz/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
            >
              <Globe className="w-4 h-4 text-white" />
            </a>

            <div
              className="relative"
              onMouseEnter={() => setIsLangOpen(true)}
              onMouseLeave={() => setIsLangOpen(false)}
            >
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold uppercase"
              >
                ru
              </button>

              <div
                className={`absolute left-0 mt-1 flex flex-col items-start transition-all duration-300 origin-top ${
                  isLangOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
                }`}
              >
                <button className="p-2 mt-1 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold uppercase w-full text-left">
                  en
                </button>
                <button className="p-2 mt-1 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold uppercase w-full text-left">
                  uz
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {showOwners && (
        <Owners isVisible={showOwners} onClose={() => setShowOwners(false)} />
      )}
    </>
  );
}

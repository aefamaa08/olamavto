import { useRef } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DealerInfo from "../components/DealerInfo";
import Models from "../components/Models";
import Credit from "../components/Credit";
import News from "../components/News";

export default function Home() {
  const creditRef = useRef(null);


  const scrollToCredit = () => {
    if (creditRef.current) {
      creditRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="font-sans">
      
      <Navbar onScrollToCredit={scrollToCredit} />

      <Hero />
      <DealerInfo />
      <Models />

      <div ref={creditRef}>
        <Credit />
      </div>

      <News />
  
    </div>
  );
}

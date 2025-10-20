import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tradein from "./pages/Tradein";
import Credit from "./pages/Credit";
import SpecialOffers from "./pages/SpecialOffers";
import OfferDetails from "./pages/OfferDetails";
import Brands from "./pages/Brands";
import ModelPage from "./pages/ModelPage";
import BrandPage from "./pages/BrandPage";
import ToOwners from "./pages/ToOwners";
import PublicOffer from "./pages/PublicOffer";
import ServiceOfferOilChange from "./pages/ServiceOfferOilChange";
import ServiceOfferDiagnostic from "./pages/ServiceOfferDiagnostic";
import MGOffer from "./pages/MGOffer";
import ServiceCenter from "./pages/ServiceCenter";
import WarrantyPage from "./pages/WarrantyPage";
import Manuals from "./pages/Manuals";
import First from "./pages/First"; 
import Second from "./pages/Second";
import Third from "./pages/Third";
import Four from "./pages/Four";
import Five from "./pages/Five";
import Six from "./pages/Six";
import Seven from "./pages/Seven";
import Eight from "./pages/Eight";
import Nine from "./pages/Nine";
function App() {
  return (
    <Router>
      <div className="bg-[#0B0E14] text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tradein" element={<Tradein />} />
            <Route path="/credit" element={<Credit />} />
            <Route path="/specialoffers" element={<SpecialOffers />} />
            <Route path="/specialoffers/:offerId" element={<OfferDetails />} />
            <Route path="/specialoffers/jetour-x50" element={<First />} />
            <Route path="/specialoffers/tracker" element={<Second />} />
            <Route path="/specialoffers/mg" element={<Third />} />
            <Route path="/specialoffers/jetour-x70" element={<Four/>} />
            <Route path="/specialoffers/mg-zs" element={<Five />} />
            <Route path="/specialoffers/onix" element={<Six />} />
            <Route path="/specialoffers/trackerh" element={<Seven/>} />
            <Route path="/specialoffers/jetour-t2" element={<Eight />} />
            <Route path="/specialoffers/jetour-s09" element={<Nine />} />
            <Route path="/public-offer" element={<PublicOffer />} />
            <Route path="/service-offers/oil-change" element={<ServiceOfferOilChange />} />
            <Route path="/service-offers/diagnostic" element={<ServiceOfferDiagnostic />} />
            <Route path="/mg-offer" element={<MGOffer />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/models/:modelName" element={<ModelPage />} />
            <Route path="/brands/:brandName" element={<BrandPage />} />
            <Route path="/toowners" element={<ToOwners />} />
            <Route path="/service-center" element={<ServiceCenter />} />
            <Route path="/warranty" element={<WarrantyPage />} />
            <Route path="/manuals" element={<Manuals />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

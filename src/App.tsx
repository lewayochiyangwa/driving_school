import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { About } from "./components/About";
import { Cta } from "./components/Cta";
import { FAQ } from "./components/FAQ";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Navbar } from "./components/Navbar";
import { Newsletter } from "./components/Newsletter";
import { Pricing } from "./components/Pricing";
import { ScrollToTop } from "./components/ScrollToTop";
import { ScrollToTopOnRouteChange } from "./components/ScrollToTopOnRouteChange";
import { Services } from "./components/Services";
import { Sponsors } from "./components/Sponsors";
import { Team } from "./components/Team";
import { Testimonials } from "./components/Testimonials";
import { FundRaisingPage } from "./pages/FundRaisingPage";
import { ReadingSourcePage } from "./pages/ReadingSourcePage";
import "./App.css";
import { ContactsNav } from "./components/ContactsNav";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import lee from "@/assets/admin.png";

// Home page component
const HomePage = () => {
  return (
    <>
      <Hero />
      <HowItWorks />
      {/*<Sponsors />
      <About />
   
      <Features />
      <Services />
      <Cta />*/}
      <Testimonials />
      <Team />
      <Newsletter />
      <ScrollToTop />
    </>
  );
};

function App() {
  const handleAiChatClick = () => {
    // AI chat functionality can be implemented here
    console.log("AI Chat clicked");
  };

  // Auto-click WhatsApp button on page load
  useEffect(() => {
    const autoClickWhatsApp = () => {
      // Wait for the WhatsApp button to be rendered
      const whatsappButton = document.querySelector('[data-testid="whatsapp-button"], .floating-whatsapp, .RFW__Pulse, [class*="whatsapp"]');
      
      if (whatsappButton) {
        // Add a small delay to ensure everything is loaded
        setTimeout(() => {
          (whatsappButton as HTMLElement).click();
        }, 2000); // 2 second delay
      } else {
        // If button not found, try again after a short delay
        setTimeout(autoClickWhatsApp, 500);
      }
    };

    // Start the auto-click process
    autoClickWhatsApp();
  }, []);

  return (
    <Router>
      <ContactsNav onAiChatClick={handleAiChatClick} />
      <Navbar />
      <ScrollToTopOnRouteChange />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fundraising" element={<FundRaisingPage />} />
        <Route path="/reading-source" element={<ReadingSourcePage />} />
      </Routes>
      <FloatingWhatsApp
                    avatar={lee}
                    accountName="Admin"
                    chatMessage="Hi there, need any assistance!"
                    phoneNumber="+263776233322"
                    className="mb-4"
                  
                />
      <Footer />
    </Router>
  );
}

export default App;

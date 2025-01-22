import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css"; // Import LocomotiveScroll styles
import Header from "./Components/Header";
import Footer from "./Components/Footer/Footer";
import ScrollToTop from "./Components/ScrollToTop";

function App() {
  useEffect(() => {
    // const locomotiveScroll = new LocomotiveScroll({});
  }, []);

  return (
    <div className="absolute">
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;

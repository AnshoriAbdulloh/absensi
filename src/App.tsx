// import { useState } from "react";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import WhyUs from "./components/sections/WhyUs";
import Rate from "./components/sections/Rate";
import Service from "./components/sections/Service";
import ContactUs from "./components/sections/ContactUs";

export default function App() {
  return (
    <section
      className={`min-h-screen w-full  flex flex-col items-center **:transition-all **:duration-500 **:ease-in-out font-dm_sans-medium `}
    >
      <Navbar />
      <main
        className={`flex flex-col items-center w-full border border-red-500`}
      >
        <Hero />
        <WhyUs />
        <Rate />
        <Service />
      </main>
      <ContactUs />
    </section>
  );
}

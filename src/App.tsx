// import { useState } from "react";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";

export default function App() {
  return (
    <section
      className={`min-h-screen w-full  flex flex-col items-center **:transition-all **:duration-500 **:ease-in-out font-dm_sans-medium`}
    >
      <Navbar />
      <main className={`flex flex-col items-center`}>
        <Hero />
        <Services />
      </main>
    </section>
  );
}

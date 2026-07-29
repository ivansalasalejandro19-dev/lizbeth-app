import { useState } from "react";
import Head from "next/head";
import ParticleBackground from "components/ParticleBackground";
import Navbar from "components/Navbar";
import Inicio from "components/Inicio";
import FlightSection from "components/FlightSection";
import GamePuzzle from "components/GamePuzzle";
import Memories from "components/Memories";
import Footer from "components/Footer";

const sections = ["inicio", "vuelo", "juegos", "recuerdos"];

export default function Home() {
  const [active, setActive] = useState("inicio");

  return (
    <>
      <Head>
        <title>Para Lizbeth ❤️</title>
      </Head>

      <ParticleBackground />

      <Navbar activeSection={active} onNavigate={setActive} />

      <main style={{ position: "relative", zIndex: 1 }}>
        {active === "inicio" && <Inicio />}
        {active === "vuelo" && <FlightSection />}
        {active === "juegos" && <GamePuzzle />}
        {active === "recuerdos" && <Memories />}
        <Footer />
      </main>
    </>
  );
}

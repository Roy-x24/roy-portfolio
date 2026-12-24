"use client";
import { useState } from "react";
import Hero from "./Hero";
import Projects from "./Projects";

// Portada y proyectos comparten el filtro: tocar un contenedor filtra la lista
export default function HomeTop() {
  const [filter, setFilter] = useState({ category: "all" });
  const pick = (tech) => {
    setFilter({ tech });
    document.getElementById("proyectos").scrollIntoView();
  };
  return (
    <>
      <Hero onPick={pick} />
      <Projects filter={filter} setFilter={setFilter} />
    </>
  );
}

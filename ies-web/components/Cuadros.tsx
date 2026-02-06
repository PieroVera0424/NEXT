"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  { id: "almeria", src: "/almeria.jpg", label: "Almería", text: "Detalle de Almería" },
  { id: "malaga", src: "/malaga.jpg", label: "Málaga", text: "Detalle de Málaga" },
  { id: "granada", src: "/granada.jpg", label: "Granada", text: "Detalle de Granada" },
];

export default function DosCuadros() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const current = slides[index];

  return (
    <article className="card card-rojo carouselCard">
      {/* Card clicable al detalle */}
      <Link href={`/noticia/${current.id}`} className="carouselLinkArea" aria-label={`Ver detalle de ${current.label}`}>
        <div
          className="carouselBg"
          style={{ backgroundImage: `url(${current.src})` }}
        />
        <div className="carouselOverlay" />

        <div className="carouselContent">
          <div className="cardTag">IES CURA VALERA</div>
          <h3 className="cardTitleBig">{current.label}</h3>

          {/* Botón/link explícito */}
          <Link href={`/noticia/${current.id}`} className="btnDetalle">
            Ver detalle
          </Link>

          <div className="dots" onClick={(e) => e.preventDefault()}>
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.preventDefault(); // evita navegar cuando cambias de slide
                  setIndex(i);
                }}
                className={`dot ${i === index ? "active" : ""}`}
                aria-label={`Ir a ${slides[i].label}`}
              />
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}

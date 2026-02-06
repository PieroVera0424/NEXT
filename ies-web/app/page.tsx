"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import DosCuadros from "../components/Cuadros";

type Post = {
  id: string;
  title: string;
  img: string;
  text: string;
};

const POSTS: Post[] = [
  {
    id: "noticia-1",
    title: "Noticia 1",
    img: "/next.png",
    text: "NADA QUE MOSTRAR",
  },
  {
    id: "malaga",
    title: "Málaga",
    img: "/malaga.jpg",
    text: "Texto completo de Málaga.",
  },
];

export default function Page() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  return (
    <>
      <Header />

      <main className="container mainGrid">
        <section className="cardsGrid">
          {/* CARD IZQUIERDA */}
          <article className="card card-rojo">
            <div className="cardTag">IES CURA VALERA</div>
            <h3 className="cardTitleBig">Noticia 1</h3>
            <p className="cardText">
              Noticias
            </p>

            <button
              className="btnDetalle"
              onClick={() => setSelectedPost(POSTS[0])}
            >
              Ver detalle
            </button>
          </article>

          {/* CARD DERECHA */}
          <DosCuadros />
        </section>

        <aside>
          <Sidebar />
        </aside>
      </main>

      <Footer />

      {/* ===== MODAL ===== */}
      {selectedPost && (
        <div className="detailBackdrop">
          <div className="detailModal">
            <h2 className="detailTitle">{selectedPost.title}</h2>

            <img
              src={selectedPost.img}
              alt={selectedPost.title}
              style={{ width: "100%", borderRadius: 14 }}
            />

            <p className="detailText">{selectedPost.text}</p>

            <button
              className="btnDetalle"
              onClick={() => setSelectedPost(null)}
            >
              Volver a inicio
            </button>
          </div>
        </div>
      )}
    </>
  );
}

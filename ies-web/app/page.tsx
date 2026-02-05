import Header from "../components/Header";
import PostCard from "../components/PostCard";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

const POSTS = [
  { id: 1, tag: "IES CURA VALERA", title: "El IES Cura Valera participa en Escuelas Activas", img: "/demo1.jpg", color: "verde" },
  { id: 2, tag: "IES CURA VALERA", title: "30 de enero, Día de la Paz", img: "/demo2.jpg", color: "morado" },
  { id: 3, tag: "IES CURA VALERA", title: "Taller de prevención contra el acoso y ciberacoso", img: "/demo3.jpg", color: "morado" },
  { id: 4, tag: "IES CURA VALERA", title: "Buzón virtual de convivencia", img: "/demo4.jpg", color: "rojo" },
  { id: 5, tag: "IES CURA VALERA", title: "Nueva aula ATECA en el IES Cura Valera", img: "/demo5.jpg", color: "verde" },
  { id: 6, tag: "IES CURA VALERA", title: "Charlas de Sanidad en el IES Cura Valera", img: "/demo6.jpg", color: "rojo" },
];

export default function Page() {
  return (
    <div>
      <Header />

      <main className="container mainGrid">
        <section className="cardsGrid">
          {POSTS.map((p) => (
            <PostCard
              key={p.id}
              tag={p.tag}
              title={p.title}
              img={p.img}
              color={p.color as "rojo" | "verde" | "morado"}
            />
          ))}
        </section>

        <aside>
          <Sidebar />
        </aside>
      </main>

      <Footer />
    </div>
  );
}

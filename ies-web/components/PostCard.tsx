type Props = {
  tag: string;
  title: string;
  img: string;
  color?: "rojo" | "verde" | "morado";
};

export default function PostCard({ tag, title, img, color = "rojo" }: Props) {
  return (
    <article className={`card card-${color}`}>
      {/* #CARD-TAG */}
      <div className="cardTag">{tag}</div>

      {/* #CARD-TITLE */}
      <h3 className="cardTitleBig">{title}</h3>

      {/* #CARD-IMG: aquí se pinta la imagen */}
      <div className="cardImg" style={{ backgroundImage: `url(${img})` }} />
    </article>
  );
}
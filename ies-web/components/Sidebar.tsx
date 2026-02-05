export default function Sidebar() {
  return (
    <div className="sidebar">
      {/* BIBLIOTECA */}
      <div className="box">
        <h3 className="boxTitle">Biblioteca Web</h3>

        <div className="sidebarImgBox">
          <img className="sidebarImgTag" src="/Biblio.png" alt="Biblioteca Web" />
        </div>

        <div className="socialRow">
          <span className="social">f</span>
          <span className="social">▶</span>
          <span className="social">◎</span>
        </div>
      </div>

      {/* IPASEN */}
      <div className="box">
        <h3 className="boxTitle">iPasen</h3>

        <div className="sidebarImgBox">
          <img className="sidebarImgTag" src="/images.png" alt="iPasen" />
        </div>
      </div>

      {/* CONTACTO */}
      <div className="box">
        <h3 className="boxTitle">Encuéntranos en…</h3>

        <p className="label">DIRECCIÓN POSTAL:</p>
        <p>
          Avda. Guillermo Reyna, 35<br />
          04600 HUÉRCAL-OVERA<br />
          Almería
        </p>

        <p className="label">DIRECCIÓN ELECTRÓNICA:</p>
        <p>
          <a href="https://iescuravalera.es">https://iescuravalera.es</a>
          <br />
          <a href="mailto:04002714.edu@juntadeandalucia.es">
            04002714.edu@juntadeandalucia.es
          </a>
        </p>
      </div>
    </div>
  );
}

console.log("✅ FOOTER REAL CARGADO");
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        {/* #FOOTER-CALENDARIO: aquí iría el calendario */}
        <div className="footerCol">
          <h3 className="footerTitle">Calendario</h3>
          <p className="muted">Febrero 2026 (mock)</p>
          <div className="calendarMock">
            L M X J V S D<br />
            1 2 3 4 5 6 7<br />
            8 9 10 11 12 13 14<br />
            15 16 17 18 19 20 21<br />
            22 23 24 25 26 27 28
          </div>
        </div>

        {/* #FOOTER-ENLACES: lista de enlaces */}
        <div className="footerCol">
          <h3 className="footerTitle">Enlaces de interés</h3>
          <ul className="footerLinks">
            <li><a href="#">Web 50 aniversario</a></li>
            <li><a href="#">Web antigua</a></li>
            <li><a href="#">Consejería de Educación</a></li>
            <li><a href="#">Séneca</a></li>
            <li><a href="#">Pasen</a></li>
          </ul>
        </div>

        {/* #FOOTER-CONTACTO: contacto + redes */}
        <div className="footerCol">
          <h3 className="footerTitle">Encuéntranos en…</h3>
          <p className="label">DIRECCIÓN POSTAL:</p>
          <p className="muted">Avda. Guillermo Reyna, 35 · 04600 HUÉRCAL-OVERA · Almería</p>

          <p className="label">DIRECCIÓN ELECTRÓNICA:</p>
          <p className="muted">iescuravalera.es · 04002714.edu@juntadeandalucia.es</p>

          <div className="socialRow">
            <span className="social">f</span>
            <span className="social">▶</span>
            <span className="social">◎</span>
          </div>
        </div>
      </div>

      {/* #FOOTER-BOTTOM: barra inferior */}
      <div className="footerBottom">
        <div className="container bottomNav">
          <a href="#">INICIO</a>
          <a href="#">NOTICIAS</a>
          <a href="#">OFERTA EDUCATIVA</a>
          <a href="#">CONTACTO</a>
        </div>
      </div>
    </footer>
  );
}

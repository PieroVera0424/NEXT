export default function Header() {
  return (
    <header className="siteHeader">
      <div className="headerBg">
        <div className="container">
          <div className="headerTop">
            <div className="brandRow">
              <div className="logoBox">
                <img src="/logo.png" alt="Logo del IES Cura Valera" className="logoImg" />
              </div>
              <div>
                <div className="brandTitle2">IES CURA VALERA, HUÉRCAL-OVERA</div>
                <div className="brandSub2">Junta de Andalucía</div>
              </div>
            </div>

            <div className="search2">
              <span>🔍</span>
              <span className="searchText2">SEARCH</span>
            </div>
          </div>

          <div className="navWrap">
            <nav className="navBox">
              <a className="navLink" href="#">Inicio</a>
              <span className="navSep">+</span>
              <a className="navLink" href="#">Noticias</a>
              <span className="navSep">+</span>
              <a className="navLink" href="#">Oferta Educativa</a>
              <span className="navSep">+</span>
              <a className="navLink" href="#">Biblioteca Escolar</a>
              <span className="navSep">+</span>
              <a className="navLink" href="#">Contacto</a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

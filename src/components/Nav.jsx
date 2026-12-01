export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label="KO home">
        <span className="nav__mark">KO</span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        <a href="#origin">Origin</a>
        <a href="#flavours">Flavours</a>
        <a href="#ritual">Ritual</a>
      </nav>
      <a className="nav__cta" href="#find">
        Find KO
      </a>
    </header>
  )
}

import { flavours } from '../data/flavours'

export default function Sections() {
  return (
    <main>
      <section className="section hero" id="top">
        <div className="hero__copy">
          <p className="eyebrow">African iced tea · Cold pressed colour</p>
          <h1 className="brand-mark">
            <span className="brand-mark__ko">KO</span>
          </h1>
          <p className="hero__lede">
            Four sun-soaked cans. Rooibos, honeybush, nartjie, marula —
            wrapped in tribal heat and poured over ice.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#flavours">
              Taste the range
            </a>
            <a className="btn btn--ghost" href="#origin">
              Our story
            </a>
          </div>
        </div>
        <div className="scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-hint__line" />
        </div>
      </section>

      <section className="section origin" id="origin">
        <div className="origin__layout">
          <div className="section__copy">
            <p className="eyebrow">From leaf to can</p>
            <h2>Brewed for bright days and louder patterns.</h2>
            <p>
              KO takes African botanicals — rooibos, honeybush, citrus peel,
              wild fruit — and cold-steeps them until the can sweats. No dull
              tea. Just colour, spice, and a long clean finish.
            </p>
            <ul className="origin__list">
              <li>
                <strong>No artificial colours</strong>
                <span>Pigment from fruit, flower, and leaf</span>
              </li>
              <li>
                <strong>No preservatives</strong>
                <span>Kept bright by cold fill, not chemistry</span>
              </li>
              <li>
                <strong>Low sugar</strong>
                <span>Lightly sweet — never syrupy</span>
              </li>
            </ul>
          </div>
          <figure className="origin__shot">
            <img
              src={flavours[0].photo}
              alt="KO Rooibos Citrus iced tea cans"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="section flavours" id="flavours">
        <div className="section__intro">
          <p className="eyebrow">Four local pours</p>
          <h2>Flavours</h2>
        </div>
        <div className="flavour-rail">
          {flavours.map((flavour, index) => (
            <article
              key={flavour.id}
              className="flavour"
              style={{
                '--flavour': flavour.color,
                '--flavour-deep': flavour.deep,
                '--flavour-accent': flavour.accent,
                '--i': index,
              }}
            >
              <div className="flavour__stage">
                <div className="flavour__province">
                  <img
                    src={flavour.provinceImage}
                    alt={`${flavour.province} landscape`}
                    loading="lazy"
                  />
                  <span className="flavour__province-label">{flavour.province}</span>
                </div>
                <div className="flavour__product">
                  <span className="flavour__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="flavour__chip">{flavour.origin.split('·')[0].trim()}</span>
                  <div className="flavour__glow" aria-hidden="true" />
                  <img src={flavour.photo} alt={`${flavour.name} cans`} loading="lazy" />
                </div>
                <div className="flavour__reveal">
                  <p className="flavour__note">{flavour.note}</p>
                </div>
              </div>
              <div className="flavour__meta">
                <h3>{flavour.name}</h3>
                <span className="flavour__arrow" aria-hidden="true">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section ritual" id="ritual">
        <div className="ritual__panel">
          <p className="eyebrow">The KO ritual</p>
          <h2>Crack. Hiss. Pattern in your palm.</h2>
          <p>
            Chill until the artwork beads with cold. Pour hard over crushed ice,
            then soft. Finish with citrus peel or a thin wheel of nartjie.
          </p>
          <ol className="ritual__steps">
            <li>Keep the can frosting — condensation is part of the look.</li>
            <li>Crush the ice. Cubes alone lose the bite too fast.</li>
            <li>Drink outside if you can. KO likes late light.</li>
          </ol>
        </div>
      </section>

      <section className="section find" id="find">
        <div className="find__inner">
          <p className="eyebrow">Across the continent</p>
          <h2>Find KO near you.</h2>
          <p>
            Stocked at grocers, cafés, and corner shops — or order a mixed crate
            and let the colours take over your fridge door.
          </p>
          <form className="find__form" onSubmit={(e) => e.preventDefault()}>
            <label className="sr-only" htmlFor="suburb">
              Your suburb
            </label>
            <input
              id="suburb"
              name="suburb"
              type="text"
              placeholder="Your suburb or city"
              autoComplete="address-level2"
            />
            <button type="submit" className="btn btn--primary">
              Check stock
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer__brand">
          <span className="nav__mark">KO</span>
        </div>
        <p>Naturally refreshing. All day long.</p>
        <div className="footer__meta">
          <span>© {new Date().getFullYear()} KO Iced Tea</span>
          <span>Refresh Naturally</span>
        </div>
      </footer>
    </main>
  )
}

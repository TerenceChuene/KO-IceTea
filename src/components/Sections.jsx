import Reveal, { RevealGroup } from './Reveal'
import { flavours } from '../data/flavours'

export default function Sections() {
  return (
    <main>
      <section className="section hero" id="top">
        <RevealGroup className="hero__copy" stagger={90} once>
          <p className="eyebrow reveal-item" data-reveal="up">
            African iced tea · Cold pressed colour
          </p>
          <h1 className="brand-mark reveal-item" data-reveal="scale">
            <span className="brand-mark__ko">KO</span>
          </h1>
          <p className="hero__lede reveal-item" data-reveal="up">
            Four sun-soaked cans. Rooibos, honeybush, nartjie, marula —
            wrapped in tribal heat and poured over ice.
          </p>
          <div className="hero__actions reveal-item" data-reveal="up">
            <a className="btn btn--primary" href="#flavours">
              Taste the range
            </a>
            <a className="btn btn--ghost" href="#origin">
              Our story
            </a>
          </div>
        </RevealGroup>
        <div className="scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-hint__line" />
        </div>
      </section>

      <section className="section origin" id="origin">
        <div className="origin__layout">
          <RevealGroup className="section__copy" stagger={100}>
            <p className="eyebrow reveal-item" data-reveal="up">
              From leaf to can
            </p>
            <h2 className="reveal-item" data-reveal="left">
              Brewed for bright days and louder patterns.
            </h2>
            <p className="reveal-item" data-reveal="up">
              KO takes African botanicals — rooibos, honeybush, citrus peel,
              wild fruit — and cold-steeps them until the can sweats. No dull
              tea. Just colour, spice, and a long clean finish.
            </p>
            <ul className="origin__list">
              <li className="reveal-item" data-reveal="left">
                <strong>No artificial colours</strong>
                <span>Pigment from fruit, flower, and leaf</span>
              </li>
              <li className="reveal-item" data-reveal="left">
                <strong>No preservatives</strong>
                <span>Kept bright by cold fill, not chemistry</span>
              </li>
              <li className="reveal-item" data-reveal="left">
                <strong>Low sugar</strong>
                <span>Lightly sweet — never syrupy</span>
              </li>
            </ul>
          </RevealGroup>
          <Reveal as="figure" className="origin__shot" variant="right" delay={160}>
            <img
              src={flavours[0].photo}
              alt="KO Rooibos Citrus iced tea cans"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      <section className="section flavours" id="flavours">
        <RevealGroup className="section__intro" stagger={90}>
          <p className="eyebrow reveal-item" data-reveal="up">
            Four local pours
          </p>
          <h2 className="reveal-item" data-reveal="up">
            Flavours
          </h2>
        </RevealGroup>
        <div className="flavour-rail">
          {flavours.map((flavour, index) => (
            <Reveal
              key={flavour.id}
              as="article"
              className="flavour"
              variant={index % 2 === 0 ? 'left' : 'right'}
              delay={index * 70}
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
                    decoding="async"
                  />
                  <span className="flavour__province-label">{flavour.province}</span>
                </div>
                <div className="flavour__product">
                  <span className="flavour__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="flavour__chip">{flavour.origin.split('·')[0].trim()}</span>
                  <div className="flavour__glow" aria-hidden="true" />
                  <img
                    src={flavour.photo}
                    alt={`${flavour.name} cans`}
                    loading="lazy"
                    decoding="async"
                  />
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
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section ritual" id="ritual">
        <RevealGroup className="ritual__panel" stagger={100}>
          <p className="eyebrow reveal-item" data-reveal="up">
            The KO ritual
          </p>
          <h2 className="reveal-item" data-reveal="left">
            Crack. Hiss. Pattern in your palm.
          </h2>
          <p className="reveal-item" data-reveal="up">
            Chill until the artwork beads with cold. Pour hard over crushed ice,
            then soft. Finish with citrus peel or a thin wheel of nartjie.
          </p>
          <ol className="ritual__steps">
            <li className="reveal-item" data-reveal="up">
              Keep the can frosting — condensation is part of the look.
            </li>
            <li className="reveal-item" data-reveal="up">
              Crush the ice. Cubes alone lose the bite too fast.
            </li>
            <li className="reveal-item" data-reveal="up">
              Drink outside if you can. KO likes late light.
            </li>
          </ol>
        </RevealGroup>
      </section>

      <section className="section find" id="find">
        <RevealGroup className="find__inner" stagger={95}>
          <p className="eyebrow reveal-item" data-reveal="up">
            Across the continent
          </p>
          <h2 className="reveal-item" data-reveal="scale">
            Find KO near you.
          </h2>
          <p className="reveal-item" data-reveal="up">
            Stocked at grocers, cafés, and corner shops — or order a mixed crate
            and let the colours take over your fridge door.
          </p>
          <form
            className="find__form reveal-item"
            data-reveal="up"
            onSubmit={(e) => e.preventDefault()}
          >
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
        </RevealGroup>
      </section>

      <footer className="footer">
        <RevealGroup className="footer__inner" stagger={80}>
          <div className="footer__brand reveal-item" data-reveal="up">
            <span className="nav__mark">KO</span>
          </div>
          <p className="reveal-item" data-reveal="up">
            Naturally refreshing. All day long.
          </p>
          <div className="footer__meta reveal-item" data-reveal="fade">
            <span>© {new Date().getFullYear()} KO Iced Tea</span>
            <span>Refresh Naturally</span>
          </div>
        </RevealGroup>
      </footer>
    </main>
  )
}

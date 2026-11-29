import { COMPANY } from "../data";

const POINTS = [
  ["Complete planning", "Mehndi to Valima, one team."],
  ["In-house catering", "Desi, BBQ & Continental menus."],
  ["Décor & stage", "Floral stages, lighting & themes."],
  ["On-time, stress-free", "Every detail coordinated."],
];

// Map2Mills jaisa: baayen text + founder card, daayen navy card — poora section ek screen mein
export default function About({ onQuote }) {
  return (
    <section className="ab" id="about">
      <div className="container ab__grid">
        <div className="ab__main">
          <span className="ab__eyebrow">About {COMPANY.name}</span>
          <h2 className="ab__title">Moments that sparkle forever</h2>
          <p className="ab__p">
            {COMPANY.legalName} plans weddings and events across Pakistan — Barat, Valima, Mehndi, Nikah,
            birthdays and corporate events — with catering, décor and coordination under one roof.
          </p>
          <p className="ab__p">
            We take care of everything behind the scenes, so you and your family can live every moment.
          </p>

          <div className="ab__card">
            <div className="ab__avatar" aria-hidden="true">AI</div>
            <div>
              <span className="ab__pill">Meet the Founder</span>
              <h3>Amir Islam</h3>
              <p className="ab__card-sub">Founder · {COMPANY.legalName}</p>
              <p>
                Amir Islam started {COMPANY.name} to give families one trusted team for their biggest days —
                one call, one plan, and every detail handled.
              </p>
            </div>
          </div>
        </div>

        <aside className="ab__dark">
          <span className="ab__pill ab__pill--dark">Why {COMPANY.name}</span>
          <h3>Everything handled, start to finish</h3>
          <p>No running between ten different vendors — we do it all.</p>
          <ul>
            {POINTS.map(([title, text]) => (
              <li key={title}>
                <span aria-hidden="true">✓</span>
                <div><strong>{title}</strong> — {text}</div>
              </li>
            ))}
          </ul>
          <div className="ab__btns">
            <button type="button" className="ab__btn" onClick={onQuote}>Plan my event →</button>
            <a className="ab__btn ab__btn--ghost" href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp {COMPANY.phone}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

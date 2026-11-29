import { IMG, TYPES } from "../data";

// har event card ka heading aur chhota sa text
const COPY = {
  barat: ["Make a grand entrance", "Dhol, lights and a royal welcome — we plan the whole Barat so your family can simply enjoy the moment."],
  walima: ["An elegant evening to remember", "Graceful décor, warm hospitality and a menu your guests will talk about long after the Valima."],
  mehndi: ["Colour, music and celebration", "Vibrant stages, floral swings and fun setups for Mehndi and Dholki nights full of laughter."],
  nikah: ["A simple, beautiful beginning", "Serene setups and calm coordination for the most meaningful moment of your wedding."],
  catering: ["Food your guests will love", "From BBQ to traditional dishes — fresh, tasty catering served on time, for any number of guests."],
  decor: ["Stages that steal the show", "Custom stage designs, flowers and lighting that turn any venue into something special."],
  birthday: ["Parties full of smiles", "Themes, cakes, balloons and entertainment — birthdays for every age, planned end to end."],
  corporate: ["Professional events, done right", "Conferences, dinners and launches with seating, sound and catering handled for you."],
};

export default function Categories({ active, onPick }) {
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow eyebrow--dark">Browse by Event</span>
          <h2>What are you celebrating?</h2>
        </div>
        {/* scroll karne par har card upar ruk jaata hai aur agla card us ke upar aa jaata hai */}
        <div className="stack">
          {TYPES.map((t, i) => {
            const [title, text] = COPY[t.id] || [t.label, ""];
            const isActive = active.includes(t.id);
            return (
              <article
                key={t.id}
                className={`stack-card ${isActive ? "is-active" : ""}`}
                style={{ "--i": i }}
              >
                <div className="stack-card__bar">
                  <span>{t.label}</span>
                  <span className="stack-card__num">{String(i + 1).padStart(2, "0")} / {String(TYPES.length).padStart(2, "0")}</span>
                </div>
                <div className="stack-card__body">
                  <div className="stack-card__text">
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <button type="button" className="stack-card__btn" onClick={() => onPick(t.id)}>
                      {isActive ? "✓ Selected — see packages" : `Plan my ${t.label}`} <span aria-hidden="true">→</span>
                    </button>
                  </div>
                  <div className="stack-card__img">
                    <img src={IMG(t.img, 900)} alt={t.label} loading="lazy" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

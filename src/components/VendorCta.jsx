import { COMPANY, TYPES } from "../data";

// Map2Mills jaisa contact: baayen rabte ki tiles, daayen form jo WhatsApp par bhejta hai — poora ek screen mein
export default function VendorCta({ onJoin }) {
  const sendOnWhatsApp = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      `Assalam o Alaikum ${COMPANY.name}! 👋`,
      `Name: ${f.get("name")}`,
      `Event: ${f.get("event")}`,
      f.get("date") && `Date: ${f.get("date")}`,
      f.get("message") && `Details: ${f.get("message")}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section className="ct" id="contact">
      <div className="container ct__grid">
        <div className="ct__text">
          <span className="ct__eyebrow">Contact</span>
          <h2 className="ct__title">Let's talk about your event</h2>
          <p className="ct__lead">
            Send us a message on WhatsApp or by email — tell us your date and guests, and we will get back to you with a custom quote.
          </p>

          <a className="ct__tile" href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <span className="ct__icon ct__icon--wa" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.1z"/></svg>
            </span>
            <span><small>WhatsApp / Call</small><strong>{COMPANY.phone}</strong></span>
          </a>
          <a className="ct__tile" href={`mailto:${COMPANY.email}`}>
            <span className="ct__icon" aria-hidden="true">✉</span>
            <span><small>Email</small><strong>{COMPANY.email}</strong></span>
          </a>
          <button type="button" className="ct__tile" onClick={onJoin}>
            <span className="ct__icon" aria-hidden="true">★</span>
            <span><small>Decorator, photographer or caterer?</small><strong>Join as Vendor →</strong></span>
          </button>
        </div>

        <form className="ct__form" onSubmit={sendOnWhatsApp}>
          <label>
            <span>Your name</span>
            <input type="text" name="name" placeholder="Name" required />
          </label>
          <div className="ct__row">
            <label>
              <span>Which event?</span>
              <select name="event" defaultValue={TYPES[0].label}>
                {TYPES.map((t) => <option key={t.id}>{t.label}</option>)}
              </select>
            </label>
            <label>
              <span>Event date</span>
              <input type="date" name="date" />
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea name="message" rows="3" placeholder="Tell us a little about your event — guests, city, budget"></textarea>
          </label>
          <button type="submit" className="ct__send">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>
            Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}

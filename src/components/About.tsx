import { about, copy, profile } from "../data";
import { assetUrl } from "../assets";
import "../about.css";

/** Same word-by-word heading as the other sections (animated by App's scroll setup). */
function ScrollHeading({ text }: { text: string }) {
  return (
    <h2 className="split" aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span className="split__w" aria-hidden="true" key={i}>
          {w}&nbsp;
        </span>
      ))}
    </h2>
  );
}

export default function About() {
  return (
    <section id="about" className="section section--about" aria-label="About">
      <div className="section__head">
        <span className="eyebrow fade-up">{copy.about.eyebrow}</span>
        <ScrollHeading text={copy.about.heading} />
        <p className="fade-up">{copy.about.lead}</p>
      </div>

      <div className="about">
        <figure className="about__card fade-up">
          <div className="about__photo">
            <img src={assetUrl("images/profile.webp")} alt={`Photo of ${profile.name}`} loading="lazy" />
          </div>
          <figcaption>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </figcaption>
        </figure>

        <div className="about__body">
          {about.paragraphs.map((p) => (
            <p className="about__p fade-up" key={p}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

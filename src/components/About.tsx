import tower from "@/assets/castillete.webp";
import { cv } from "@/data/cv";

const facts = [
  { label: "Disponibilidad", value: cv.availability },
  { label: "Ubicación", value: cv.location },
  { label: "Idiomas", value: cv.languages },
  { label: "Inteligencia artificial", value: cv.ai },
];

// "Paciencia", "Entendimiento"… → una sola frase.
const softSkills = cv.softSkills
  .map((skill, i) => (i === 0 ? skill : skill.toLowerCase()))
  .join(", ")
  .replace(/, ([^,]*)$/, " y $1");

export const About = () => (
  <section id="sobre-mi" className="about">
    <img
      className="about-photo"
      src={tower}
      width={1100}
      height={1280}
      loading="lazy"
      alt="Castillete de la mina de Corocoro bajo un cielo nublado"
    />
    <div className="section">
      <h2 className="sr-only">Sobre mí</h2>
      <p className="statement">{cv.approach}</p>
      <div className="about-details">
        <div>
          <h3>Habilidades blandas</h3>
          <p className="soft-skills">{softSkills}.</p>
        </div>
        <div>
          <h3>Datos</h3>
          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);

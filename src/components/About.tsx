import towerSmall from "@/assets/castillete-960.webp";
import tower from "@/assets/castillete-1920.webp";
import { SectionHeading } from "@/components/SectionHeading";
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
    <div className="sec about-copy">
      <SectionHeading label="Sobre mí" title={cv.approach} />
      <div className="row" data-fx="up">
        <h3>Habilidades blandas</h3>
        <p className="skills">{softSkills}.</p>
      </div>
      <div className="row" data-fx="up">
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
    <div className="about-photo">
      <img
        src={tower}
        srcSet={`${towerSmall} 960w, ${tower} 1920w`}
        sizes="(min-width: 1240px) 95vw, 100vw"
        width={1920}
        height={1440}
        loading="lazy"
        alt="Castillete de la mina de Corocoro bajo un cielo nublado"
      />
    </div>
  </section>
);

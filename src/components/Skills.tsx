import copper from "@/assets/cobre-nativo.webp";
import { cv } from "@/data/cv";

export const Skills = () => (
  <section id="conocimientos" className="section split">
    <div className="skills-intro">
      <h2>En qué puedo ayudarte</h2>
      <figure>
        <img src={copper} width={390} height={400} loading="lazy" alt="Cristal de cobre nativo, rojizo y con pátina verde" />
        <figcaption>
          Cobre nativo de Corocoro. El mismo metal lleva la corriente dentro de tu computadora.
        </figcaption>
      </figure>
    </div>
    <dl className="skill-list">
      {cv.skills.map((skill) => (
        <div key={skill.title}>
          <dt>{skill.title}</dt>
          <dd>{skill.description}</dd>
        </div>
      ))}
    </dl>
  </section>
);

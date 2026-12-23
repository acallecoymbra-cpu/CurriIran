import type { PointerEvent } from "react";
import copper from "@/assets/cobre-nativo.webp";
import { AppsIcon, CartIcon, CloudIcon, ComputerIcon, SystemIcon, WindowsIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { cv } from "@/data/cv";

// Mismo orden que cv.skills. La primera tarjeta encabeza y la última cierra a todo el ancho.
const cards = [
  { Icon: ComputerIcon, className: "card lead-card wide" },
  { Icon: SystemIcon, className: "card" },
  { Icon: AppsIcon, className: "card" },
  { Icon: WindowsIcon, className: "card" },
  { Icon: CloudIcon, className: "card" },
  { Icon: CartIcon, className: "card wide" },
];

const followLight = (e: PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--py", `${e.clientY - box.top}px`);
};

const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  e.currentTarget.style.setProperty("--ry", `${x * 16}deg`);
  e.currentTarget.style.setProperty("--rx", `${y * -12}deg`);
};

const untilt = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.removeProperty("--ry");
  e.currentTarget.style.removeProperty("--rx");
};

export const Skills = () => (
  <section id="servicios" className="sec on-ivory serv">
    <div className="intro">
      <SectionHeading label="Servicios" title={["En qué puedo", "ayudarte"]} />
      <figure className="mineral" data-fx="wipe" onPointerMove={tilt} onPointerLeave={untilt}>
        <i />
        <img
          src={copper}
          width={780}
          height={800}
          alt="Cristal de cobre nativo, rojizo y con pátina verde"
        />
        <figcaption>
          Cobre nativo de Corocoro. El mismo metal lleva la corriente dentro de tu computadora.
        </figcaption>
      </figure>
    </div>
    <ul className="cards">
      {cv.skills.map((skill, i) => {
        const { Icon, className } = cards[i];
        return (
          <li key={skill.title} className={className} data-fx="up" onPointerMove={followLight}>
            <Icon />
            <h3>{skill.title}</h3>
            <p>{skill.description}.</p>
          </li>
        );
      })}
    </ul>
  </section>
);

import { ChipIcon, HeadsetIcon, ShieldIcon } from "@/components/icons";
import { Ridges } from "@/components/Ridges";
import { SectionHeading } from "@/components/SectionHeading";
import { cv } from "@/data/cv";

// Mismo orden que cv.education.
const icons = [ChipIcon, ShieldIcon, HeadsetIcon];

export const Experience = () => (
  <div className="rec">
    <section id="experiencia" className="sec on-ivory exp">
      <SectionHeading label="Experiencia" title="Experiencia profesional" />
      <ol className="time">
        {cv.experience.map((job) => (
          <li key={job.title} className="job" data-fx="up">
            <p className="date">{job.period}</p>
            <div>
              <h3>{job.title}</h3>
              <p className="firm">{job.company}</p>
              <ul className="tasks">
                {job.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
    <section id="formacion" className="sec edu">
      <SectionHeading label="Formación" title="Formación académica y complementaria" />
      <ul>
        {cv.education.map((item, i) => {
          const Icon = icons[i];
          return (
            <li key={item.title} data-fx="up">
              <Icon />
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}.</p>
              </div>
            </li>
          );
        })}
      </ul>
      <Ridges />
    </section>
  </div>
);

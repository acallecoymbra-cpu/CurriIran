import { cv } from "@/data/cv";

export const Experience = () => (
  <section id="experiencia" className="record">
    <div className="section">
      <h2>Experiencia</h2>
      <ol className="jobs">
        {cv.experience.map((job) => (
          <li key={job.title}>
            <p className="period">{job.period}</p>
            <div>
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              <ul>
                {job.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
    <div className="section education">
      <h2>Formación</h2>
      <ul>
        {cv.education.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

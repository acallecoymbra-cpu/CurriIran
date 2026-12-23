import { useState } from "react";
import { cv, mailto } from "@/data/cv";
import ropewaySmall from "@/assets/andarivel-960.webp";
import ropeway from "@/assets/andarivel-1920.webp";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Sin servidor: abre el programa de correo del visitante con el mensaje ya escrito.
    const subject = encodeURIComponent(`Contacto desde tu CV web: ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}`);
    window.location.href = `${mailto}?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <section className="contact">
      <img
        className="contact-photo"
        src={ropeway}
        srcSet={`${ropewaySmall} 960w, ${ropeway} 1920w`}
        sizes="100vw"
        width={1920}
        height={1440}
        loading="lazy"
        alt="Torres del andarivel de Corocoro, con una vagoneta colgada del cable"
      />
      <div id="contacto" className="section contact-grid">
        <div>
          <h2>Hablemos</h2>
          <p className="contact-lead">
            Si tu computadora necesita arreglo o tienes una oportunidad de trabajo, llámame o escríbeme.
          </p>
          <ul className="contact-links">
            <li>
              <a href={cv.phoneHref}>{cv.phone}</a>
            </li>
            <li>
              <a href={mailto}>{cv.email}</a>
            </li>
            <li>{cv.location}</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Tu nombre</label>
          <input id="name" name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
          <label htmlFor="message">Mensaje</label>
          <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} required />
          <button type="submit" className="button button-primary">
            Abrir en mi correo
          </button>
          <p className="form-note">Se abre tu programa de correo con el mensaje listo para enviar.</p>
        </form>
      </div>
    </section>
  );
};

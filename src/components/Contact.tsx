import { useRef, useState } from "react";
import { MailIcon, PhoneIcon, PinIcon, SendIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { cv, mailto } from "@/data/cv";

type Field = "name" | "message";

const errorText: Record<Field, string> = {
  name: "Escribe tu nombre para saber quién me contacta.",
  message: "Escribe un mensaje antes de abrir el correo.",
};

export const Contact = () => {
  const [form, setForm] = useState<Record<Field, string>>({ name: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing = (Object.keys(errorText) as Field[]).filter((field) => !form[field].trim());
    setErrors(Object.fromEntries(missing.map((field) => [field, errorText[field]])));
    if (missing.length > 0) {
      formRef.current?.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
      return;
    }
    // Sin servidor: abre el programa de correo del visitante con el mensaje ya escrito.
    const name = form.name.trim();
    const subject = encodeURIComponent(`Contacto desde tu CV web: ${name}`);
    const body = encodeURIComponent(`${form.message.trim()}\r\n\r\n${name}`);
    window.location.href = `${mailto}?subject=${subject}&body=${body}`;
  };

  const fieldProps = (field: Field) => ({
    id: field,
    name: field,
    value: form[field],
    required: true,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
  });

  const error = (field: Field) =>
    errors[field] && (
      <p id={`${field}-error`} className="field-error">
        {errors[field]}
      </p>
    );

  return (
    <section id="contacto" className="sec contact">
      <div>
        <SectionHeading label="Contacto" title="Hablemos" />
        <p className="say" data-fx="up">
          Si tu computadora necesita arreglo o tienes una oportunidad de trabajo, llámame o escríbeme.
        </p>
        <ul className="ways" data-fx="up">
          <li>
            <PhoneIcon />
            <a href={cv.phoneHref}>{cv.phone}</a>
          </li>
          <li>
            <MailIcon />
            <a href={mailto}>{cv.email}</a>
          </li>
          <li>
            <PinIcon />
            <span>{cv.location}</span>
          </li>
        </ul>
      </div>

      <form ref={formRef} className="form" data-fx="up" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Tu nombre</label>
        <input {...fieldProps("name")} autoComplete="name" placeholder="Ingresa tu nombre" />
        {error("name")}
        <label htmlFor="message">Mensaje</label>
        <textarea {...fieldProps("message")} rows={4} placeholder="Cuéntame en qué te puedo apoyar…" />
        {error("message")}
        <button type="submit" className="btn btn-1">
          <SendIcon />
          Abrir en mi correo
        </button>
        <p className="note">Se abrirá tu programa de correo con el mensaje listo para enviar.</p>
      </form>
    </section>
  );
};

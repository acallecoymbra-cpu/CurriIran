import { Download, Phone } from "lucide-react";
import townSmall from "@/assets/corocoro-960.webp";
import town from "@/assets/corocoro-1920.webp";
import profileImage from "@/assets/profile.jpg";
import cvFile from "@/files/cv.pdf";
import { cv } from "@/data/cv";

export const Hero = () => (
  <section className="hero" id="inicio">
    <div className="hero-scene">
      <img
        src={town}
        srcSet={`${townSmall} 960w, ${town} 1920w`}
        sizes="(min-width: 1024px) 100vw, 170vw"
        width={1920}
        height={1339}
        alt="Vista de Corocoro entre cerros rojizos, con las torres de la mina"
      />
      <h1 className="hero-name">
        <span>{cv.firstName}</span> <span>{cv.lastName}</span>
      </h1>
      <p className="hero-place">Corocoro, La Paz: tierra de cobre</p>
    </div>

    <div className="hero-band">
      <img
        className="hero-photo"
        src={profileImage}
        width={800}
        height={800}
        alt={`Foto de ${cv.firstName} ${cv.lastName}`}
      />
      <div className="hero-copy">
        <p className="hero-role">{cv.role}</p>
        <p className="hero-summary">{cv.summary}</p>
      </div>
      <div className="actions">
        <a className="button button-primary" href={cv.phoneHref}>
          <Phone aria-hidden="true" />
          Llamar al {cv.phone}
        </a>
        <a className="button button-quiet" href={cvFile} download="CV_Rob_Iran_Calle_Coymbra.pdf">
          <Download aria-hidden="true" />
          Descargar CV
        </a>
      </div>
    </div>
  </section>
);

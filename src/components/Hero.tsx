import townSmall from "@/assets/corocoro-960.webp";
import town from "@/assets/corocoro-1920.webp";
import profileImage from "@/assets/profile.jpg";
import cvFile from "@/files/cv.pdf";
import { DownloadIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { cv } from "@/data/cv";

export const Hero = () => (
  <section className="hero" id="inicio">
    <img
      className="hero-bg"
      src={town}
      srcSet={`${townSmall} 960w, ${town} 1920w`}
      sizes="(min-width: 1240px) 100vw, 900px"
      width={1920}
      height={1338}
      alt=""
    />
    <div className="portrait">
      <img src={profileImage} width={956} height={1195} alt={`Foto de ${cv.firstName} ${cv.lastName}`} />
      <svg className="edge" viewBox="0 0 416 556" aria-hidden="true">
        <path d="M352 1H78L1 293V470" pathLength={1} />
      </svg>
    </div>
    <div className="hero-copy">
      <p className="eyebrow">Portafolio profesional</p>
      <h1>
        <span>
          <span>{cv.firstName}</span>
        </span>{" "}
        <span>
          <span>{cv.lastName}</span>
        </span>
      </h1>
      <p className="role">{cv.role}</p>
      <p className="lead">{cv.summary}</p>
      <div className="acts">
        <a className="btn btn-1" href={cv.phoneHref}>
          <PhoneIcon />
          Llamar al {cv.phone}
        </a>
        <a className="btn btn-2" href={cvFile} download="CV_Rob_Iran_Calle_Coymbra.pdf">
          <DownloadIcon />
          Descargar CV
        </a>
      </div>
    </div>
    <p className="place">
      <PinIcon />
      En la foto: Corocoro, La Paz (tierra de cobre)
    </p>
  </section>
);

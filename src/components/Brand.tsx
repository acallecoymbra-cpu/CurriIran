import { cv } from "@/data/cv";

export const Brand = () => (
  <a href="#inicio" className="brand">
    <svg viewBox="0 0 60 36" aria-hidden="true">
      <path d="M2 34 24 7l10 13 7-8 17 22" />
      <path d="m16 30 6-5 5 4 6-6" />
    </svg>
    <span>
      <b>
        {cv.firstName} {cv.lastName}
      </b>
      <small>{cv.role}</small>
    </span>
  </a>
);

interface SectionHeadingProps {
  label: string;
  /** Un texto, o una lista para fijar los saltos de línea. */
  title: string | string[];
}

export const SectionHeading = ({ label, title }: SectionHeadingProps) => (
  <div data-fx="up">
    <p className="eyebrow">{label}</p>
    <h2>{typeof title === "string" ? title : title.map((line) => <span key={line}>{line} </span>)}</h2>
  </div>
);

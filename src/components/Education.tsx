import { Award, GraduationCap, Shield } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    type: "Estudios",
    title: "Ingeniería Electrónica",
    detail: "Primeros dos semestres, en curso",
  },
  {
    icon: Shield,
    type: "Formación",
    title: "Formación militar",
    detail: "Bolivia, 2025",
  },
  {
    icon: Award,
    type: "Curso",
    title: "Atención al cliente",
    detail: "Mx Collection, may. – ago. 2026",
  },
];

export const Education = () => (
  <section id="education" className="py-20 px-6 relative">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 pb-1">
          <span className="gradient-text text-glow">Formación</span>
        </h2>
        <p className="text-muted-foreground text-lg">Estudios y cursos</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {education.map((item) => (
          <div
            key={item.title}
            className="p-6 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-primary/30 card-glow"
          >
            <div className="inline-flex p-3 mb-5 rounded-lg bg-primary/10 border border-primary/30">
              <item.icon className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-primary font-medium mb-1">{item.type}</p>
            <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
            <p className="text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

import { useEffect, useRef, useState } from "react";
import { Bot, CalendarCheck, Languages, MapPin } from "lucide-react";
import { cv } from "@/data/cv";

const facts = [
  { icon: CalendarCheck, label: "Disponibilidad", value: cv.availability },
  { icon: MapPin, label: "Ubicación", value: cv.location },
  { icon: Languages, label: "Idiomas", value: cv.languages },
  { icon: Bot, label: "Inteligencia artificial", value: cv.ai },
];

export const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 pb-1">
              <span className="gradient-text text-glow">Sobre mí</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {cv.role}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6 animate-slide-in-left">
              <h3 className="text-3xl font-bold text-foreground">
                Técnico, ordenado y paciente
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{cv.summary}</p>
              <p className="text-muted-foreground text-lg leading-relaxed">{cv.approach}</p>
            </div>

            <div className="space-y-6 animate-slide-in-right">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-primary/30 card-glow">
                <h4 className="text-xl font-semibold mb-6 text-primary">Habilidades blandas</h4>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {cv.softSkills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      <span className="text-muted-foreground">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Datos */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facts.map((stat, index) => (
              <div
                key={stat.label}
                className="p-6 rounded-xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-primary/20 hover:border-primary/50 transition-all card-glow text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <div className="text-lg font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

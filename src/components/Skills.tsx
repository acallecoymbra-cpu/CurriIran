import { useEffect, useRef, useState } from "react";
import { AppWindow, Cloud, FileSpreadsheet, HardDrive, Monitor, ShoppingCart } from "lucide-react";

const skillCategories = [
  {
    icon: Monitor,
    title: "Computadoras",
    description: "Arreglos, reparaciones e instalación de equipos",
  },
  {
    icon: HardDrive,
    title: "Sistemas operativos",
    description: "Instalación, actualización y restauración",
  },
  {
    icon: AppWindow,
    title: "Aplicaciones",
    description: "Instalación y actualización de programas",
  },
  {
    icon: FileSpreadsheet,
    title: "Servicios de Microsoft",
    description: "Instalación de Word, Excel, PowerPoint y Outlook",
  },
  {
    icon: Cloud,
    title: "Trabajo en la nube",
    description: "OneDrive y Google Drive",
  },
  {
    icon: ShoppingCart,
    title: "Compras por internet",
    description: "Uso de aplicaciones como Takenos y Airtm",
  },
];

export const Skills = () => {
  const [visibleCategories, setVisibleCategories] = useState<number[]>([]);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = skillCategories.map((_, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCategories(prev => [...new Set([...prev, index])]);
          }
        },
        { threshold: 0.2 }
      );

      if (categoryRefs.current[index]) {
        observer.observe(categoryRefs.current[index]!);
      }

      return observer;
    });

    return () => observers.forEach(observer => observer.disconnect());
  }, []);

  return (
    <section id="skills" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 pb-1">
            <span className="gradient-text text-glow">Conocimientos técnicos</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            En qué puedo ayudarte
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              ref={el => { categoryRefs.current[categoryIndex] = el; }}
              className={`p-6 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-primary/30 card-glow transition-all duration-700 ${
                visibleCategories.includes(categoryIndex)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {category.title}
                </h3>
              </div>

              <p className="text-muted-foreground leading-relaxed">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

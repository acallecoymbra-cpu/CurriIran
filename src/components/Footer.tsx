import { Mail, Phone } from "lucide-react";
import { cv, mailto } from "@/data/cv";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-6 border-t border-primary/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">{cv.firstName} {cv.lastName}</h3>
            <p className="text-muted-foreground">
              {cv.role}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Secciones</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                  Sobre mí
                </a>
              </li>
              <li>
                <a href="#experience" className="text-muted-foreground hover:text-primary transition-colors">
                  Experiencia
                </a>
              </li>
              <li>
                <a href="#education" className="text-muted-foreground hover:text-primary transition-colors">
                  Formación
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Contacto</h4>
            <div className="flex gap-4">
              <a
                href={mailto}
                aria-label="Enviar correo"
                className="p-3 rounded-full bg-card border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href={cv.phoneHref}
                aria-label="Llamar"
                className="p-3 rounded-full bg-card border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all hover:scale-110"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-primary/20 text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} {cv.firstName} {cv.lastName}
          </p>
        </div>
      </div>
    </footer>
  );
};

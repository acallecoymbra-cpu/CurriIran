import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { cv, mailto } from "@/data/cv";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Sin servidor: abre el programa de correo del visitante con el mensaje ya escrito.
    const subject = encodeURIComponent(`Contacto desde tu CV web: ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n${formData.name}\n${formData.email}`
    );
    window.location.href = `${mailto}?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 pb-1">
            <span className="gradient-text text-glow">Contacto</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Disponibilidad inmediata
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="animate-slide-in-left">
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Hablemos
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Si buscas soporte técnico o tienes una oportunidad de trabajo, escríbeme o llámame.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-primary/20 hover:border-primary/50 transition-colors">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Correo</p>
                    <a 
                      href={mailto} 
                      className="text-foreground hover:text-primary transition-colors font-medium text-sm sm:text-base break-all"
                    >
                      {cv.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-primary/20 hover:border-primary/50 transition-colors">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Teléfono</p>
                    <a 
                      href={cv.phoneHref} 
                      className="text-foreground hover:text-primary transition-colors font-medium text-sm sm:text-base break-all"
                    >
                      {cv.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-primary/20 hover:border-primary/50 transition-colors">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Ubicación</p>
                    <p className="text-foreground font-medium">
                      {cv.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-in-right">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-primary/30 card-glow space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                    Tu nombre
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nombre y apellido"
                    className="bg-background/50 border-primary/30 focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                    Tu correo
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="nombre@correo.com"
                    className="bg-background/50 border-primary/30 focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                    Mensaje
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="¿En qué puedo ayudarte?"
                    rows={6}
                    className="bg-background/50 border-primary/30 focus:border-primary resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/50 hover:shadow-primary/80 transition-all"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Escribir correo
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

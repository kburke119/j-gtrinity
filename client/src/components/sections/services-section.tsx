import { Card } from "@/components/ui/card";
import { Users, Building2, Heart } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Individual Support",
    description: "Personalized one-on-one care and support tailored to each client's unique needs, preferences, and goals for independent living.",
    testId: "card-service-individual",
  },
  {
    icon: Building2,
    title: "Community Based Support",
    description: "Assistance with community integration, social activities, and building meaningful relationships to foster independence and belonging.",
    testId: "card-service-community",
  },
  {
    icon: Heart,
    title: "Respite",
    description: "Temporary relief care for family caregivers, providing quality support for your loved ones while you take a well-deserved break.",
    testId: "card-service-respite",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 tracking-tight uppercase tracking-wide sm:tracking-widest">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive home health care services tailored to meet the unique needs of each client with compassion and professionalism.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-6 sm:p-8 hover-elevate active-elevate-2 transition-all duration-200"
                data-testid={service.testId}
              >
                <div className="flex flex-col items-start gap-4">
                  <div className="bg-primary/10 p-4 rounded-xl">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

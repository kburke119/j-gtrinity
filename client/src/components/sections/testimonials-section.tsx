import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {

  return (
    <section id="testimonials" className="py-20 md:py-28 overflow-hidden" data-testid="section-testimonials">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 tracking-tight uppercase tracking-wide sm:tracking-widest">
              What People Say
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Hear from families, clients, and caregivers who have experienced the difference that compassionate, personalized care makes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <Card 
                key={testimonial.id} 
                className="p-6 sm:p-8 hover-elevate transition-all" 
                data-testid={`card-testimonial-${testimonial.id}`}
              >
                <CardContent className="p-0">
                  <div className="mb-6">
                    <Quote className="w-10 h-10 text-primary opacity-30" />
                  </div>
                  <p className="text-foreground leading-relaxed mb-6 text-base" data-testid={`text-testimonial-content-${testimonial.id}`}>
                    "{testimonial.content}"
                  </p>
                  <div className="border-t border-border pt-4">
                    <p className="font-heading font-semibold text-foreground" data-testid={`text-testimonial-name-${testimonial.id}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${testimonial.id}`}>
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

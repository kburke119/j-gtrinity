import { Card } from "@/components/ui/card";
import { Phone, AlertCircle, Heart, Shield } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 tracking-tight">
              Get <span className="text-primary">Help</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              If you or someone you know needs immediate assistance, resources are available. Your safety and wellbeing are our priority.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 sm:p-8 hover-elevate" data-testid="card-hippa">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="bg-primary/10 p-4 rounded-xl">
                  <Shield className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-2">HIPPA</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Health Insurance Portability and Accountability resources and support.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 sm:p-8 hover-elevate" data-testid="card-mental-illness">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="bg-primary/10 p-4 rounded-xl">
                  <Heart className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Mental Illness</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Mental health support and crisis intervention services available.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 sm:p-8 hover-elevate" data-testid="card-physical-abuse">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="bg-primary/10 p-4 rounded-xl">
                  <AlertCircle className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Physical Abuse</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Help is available for those experiencing physical abuse or violence.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="bg-destructive/10 border-destructive/30 p-6 sm:p-8 md:p-12 overflow-hidden" data-testid="card-emergency">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="bg-destructive/20 p-6 rounded-2xl flex-shrink-0">
                <Phone className="w-16 h-16 text-destructive" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-4">
                  Emergency Assistance
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If you or someone you know is experiencing a <strong>life-threatening emergency</strong>, please call 9-1-1 immediately.
                </p>
                <a
                  href="tel:911"
                  className="inline-flex items-center gap-3 bg-destructive text-destructive-foreground px-8 py-4 rounded-lg font-heading font-bold text-lg hover-elevate active-elevate-2"
                  data-testid="button-call-911"
                >
                  <Phone className="w-6 h-6" />
                  Call 9-1-1
                </a>
              </div>
            </div>
          </Card>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Your safety matters. If you need immediate help, don't hesitate to reach out. Emergency services are available 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

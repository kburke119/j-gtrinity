import { CheckCircle2, Heart, Users, Wallet, Trophy } from "lucide-react";

const reasons = [
  {
    icon: Heart,
    title: "Personalized Care Plans",
    description: "Every client receives a customized care plan designed specifically for their unique needs and preferences.",
  },
  {
    icon: Users,
    title: "Compassionate Caregivers",
    description: "Our caregivers are vetted professionals or trusted family members who provide care with empathy and respect.",
  },
  {
    icon: Wallet,
    title: "Flexible Funding Options",
    description: "Through Medicaid Programs.",
  },
  {
    icon: Trophy,
    title: "Community Engagement",
    description: "We're committed to helping adults with special needs remain active, engaged, and connected in their community.",
  },
];

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 tracking-tight">
              Why Choose <span className="text-primary">J&G Trinity Care</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We stand out through our commitment to compassionate care, flexible programs, and unwavering dedication to our clients' well-being.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="flex items-start gap-6 p-6 rounded-lg hover-elevate transition-all"
                data-testid={`feature-${index}`}
              >
                <div className="bg-primary/10 p-4 rounded-xl flex-shrink-0">
                  <reason.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 sm:p-8 md:p-12 border border-primary/20">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-4">
                  Experience the Difference
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Join the families who trust J&G Trinity Care for compassionate, professional home health care services. We're here to support you and your loved ones every step of the way.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">Licensed and insured for your peace of mind</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">Serving the New Jersey community with pride</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">Dedicated to quality care and client satisfaction</span>
                  </li>
                </ul>
              </div>
              <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center min-w-[280px]">
                <div className="text-6xl font-heading font-bold mb-2">A+</div>
                <div className="text-lg font-semibold mb-1">Rated Service</div>
                <div className="text-sm opacity-90">Trusted by families across New Jersey</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

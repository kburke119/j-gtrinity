import { Button } from "@/components/ui/button";
import { Heart, Users } from "lucide-react";
import { trackConsultationRequest, trackEmploymentApplicationClick } from "@/lib/analytics";
import logoUrl from "@/assets/logo.png";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/5 pt-20">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwQTU3NDEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzMuMzE0IDAgNiAyLjY4NiA2IDZzLTIuNjg2IDYtNiA2LTYtMi42ODYtNi02IDIuNjg2LTYgNi02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <img
              src={logoUrl}
              alt="J&G Trinity Care"
              className="w-48 md:w-64 h-auto"
              style={{ imageRendering: 'crisp-edges' }}
              data-testid="img-hero-logo"
            />
          </div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground mb-6 tracking-tight leading-tight">
            Compassionate Home
            <br />
            <span className="text-primary">Health Care</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Quality care for your loved ones at home. Dedicated to enhancing the quality of life for our clients and their families with personalized, professional support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-2xl mx-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto px-6 sm:px-8 py-6 text-sm sm:text-base font-heading font-semibold tracking-wide"
              onClick={() => {
                trackConsultationRequest();
                scrollToSection("contact");
              }}
              data-testid="button-schedule-consultation"
            >
              <Heart className="w-5 h-5 mr-2 flex-shrink-0" />
              <span className="whitespace-nowrap">Schedule Consultation</span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto px-6 sm:px-8 py-6 text-sm sm:text-base font-heading font-semibold tracking-wide border-2"
              onClick={() => {
                trackEmploymentApplicationClick();
                scrollToSection("employment");
              }}
              data-testid="button-apply-employment"
            >
              <Users className="w-5 h-5 mr-2 flex-shrink-0" />
              <span className="whitespace-nowrap">Apply for Employment</span>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center justify-center min-h-[120px]">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">2+</div>
              <div className="text-sm text-muted-foreground font-medium">Years of Service</div>
            </div>
            <div className="flex flex-col items-center justify-center min-h-[120px]">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground font-medium">Client Satisfaction</div>
            </div>
            <div className="flex flex-col items-center justify-center min-h-[120px]">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">6 Days</div>
              <div className="text-sm text-muted-foreground font-medium">Open Per Week</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}

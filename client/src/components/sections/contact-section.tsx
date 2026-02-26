import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { trackPhoneClick, trackEmailClick } from "@/lib/analytics";

export function ContactSection() {
  const handleContactClick = () => {
    const email = "jgtrinitycare@gmail.com";
    const subject = encodeURIComponent("Consultation Request from Website");
    const body = encodeURIComponent("Hello,\n\nI would like to schedule a consultation.\n\nName: \nPhone: \nBest time to contact: \n\nMessage:\n\n");
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 tracking-tight uppercase tracking-wide sm:tracking-widest">
              Contact Us
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Ready to schedule a consultation? Get in touch with us today and discover how we can support you and your loved ones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 sm:p-8" data-testid="card-contact-info">
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-6">
                Get in Touch
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-1">Phone</div>
                    <a
                      href="tel:9735088570"
                      className="text-primary hover:underline text-lg"
                      data-testid="link-phone"
                      onClick={() => trackPhoneClick()}
                    >
                      (973) 508-8570
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-1">Email</div>
                    <a
                      href="mailto:jgtrinitycare@gmail.com"
                      className="text-primary hover:underline break-all text-sm sm:text-base"
                      data-testid="link-email"
                      onClick={() => trackEmailClick()}
                    >
                      jgtrinitycare@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-1">Location</div>
                    <p className="text-muted-foreground">
                      Serving New Jersey
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-1">Business Hours</div>
                    <p className="text-muted-foreground">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 4:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 overflow-hidden" data-testid="card-contact-cta">
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">
                Schedule a Consultation
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Fill out the form below and we'll get back to you shortly to discuss how we can help.
              </p>
              
              <div 
                className="w-full overflow-hidden rounded-lg bg-background"
                style={{ height: '630px', position: 'relative' }}
              >
                <iframe 
                  src="https://docs.google.com/forms/d/e/1FAIpQLSf2lmFcDhvNiT61j09BMsOxt83-z21GZ4X0LdkXghHAbZgmhQ/viewform?embedded=true"
                  width="100%"
                  height="870"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  style={{ 
                    position: 'absolute', 
                    top: '-240px',
                    left: 0,
                    border: 'none'
                  }}
                  title="Schedule a Consultation Form"
                  data-testid="iframe-google-form"
                >
                  Loading…
                </iframe>
              </div>

              <div className="mt-6 text-center text-xs text-muted-foreground">
                <p>Or call us at <a href="tel:9735088570" className="text-primary hover:underline font-semibold">(973) 508-8570</a></p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

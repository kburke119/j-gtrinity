import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border py-12 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-primary" aria-hidden="true" />
                <span className="font-heading font-bold text-xl text-foreground">
                  J&amp;G Trinity Care
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Providing compassionate and personalized home health care services to enhance the quality of life for our clients and their families across New Jersey.
              </p>
              <p className="text-xs text-muted-foreground">
                Licensed and insured home health care provider
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <h3 className="font-heading font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#services"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-footer-services"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#why-choose"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-footer-why-us"
                  >
                    Why Us
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-footer-contact"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#employment"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-footer-employment"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-footer-about"
                  >
                    Get Help
                  </a>
                </li>
              </ul>
            </nav>

            <address className="not-italic">
              <h3 className="font-heading font-semibold text-foreground mb-4">Contact Info</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="tel:+19735088570"
                    className="hover:text-primary transition-colors"
                    data-testid="link-footer-phone"
                  >
                    (973) 508-8570
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:jgtrinitycare@gmail.com"
                    className="hover:text-primary transition-colors break-all"
                    data-testid="link-footer-email"
                  >
                    jgtrinitycare@gmail.com
                  </a>
                </li>
                <li>New Jersey</li>
              </ul>
            </address>
          </div>

          <div className="pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground text-center md:text-left">
                &copy; {new Date().getFullYear()} J&amp;G Trinity Care LLC. All Rights Reserved.
              </p>
              <p className="text-xs text-muted-foreground text-center">
                Website by{" "}
                <a
                  href="https://mainstreetdigitalconsulting.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Main Street Digital Consulting
                </a>
              </p>
              <a
                href="#hero"
                className="text-sm text-primary hover:underline font-medium"
                data-testid="link-back-to-top"
                aria-label="Back to top of page"
              >
                Back to Top &#8593;
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

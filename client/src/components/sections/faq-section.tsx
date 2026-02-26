import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { trackFAQExpand } from "@/lib/analytics";
import { faqs, type Faq } from "@/data/faqs";

export function FaqSection() {

  // Group FAQs by category
  const categories = Array.from(new Set(faqs.map(faq => faq.category)));
  const faqsByCategory = categories.reduce((acc, category) => {
    acc[category] = faqs.filter(faq => faq.category === category);
    return acc;
  }, {} as Record<string, Faq[]>);

  return (
    <section id="faq" className="py-20 md:py-28 bg-muted/30 overflow-hidden" data-testid="section-faq">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-4 tracking-tight uppercase tracking-normal sm:tracking-wide md:tracking-widest">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Find answers to common questions about the Personal Preference Program, eligibility, and our services.
            </p>
          </div>

          <div className="space-y-8">
            {categories.map((category, catIndex) => (
              <div key={category} data-testid={`faq-category-${catIndex}`}>
                {categories.length > 1 && (
                  <h3 className="font-heading font-semibold text-xl text-primary mb-4" data-testid={`faq-category-title-${catIndex}`}>
                    {category}
                  </h3>
                )}
                <Accordion 
                  type="single" 
                  collapsible 
                  className="space-y-4"
                  onValueChange={(value) => {
                    if (value) {
                      const expandedFaq = faqsByCategory[category].find(f => `faq-${f.id}` === value);
                      if (expandedFaq) {
                        trackFAQExpand(expandedFaq.question);
                      }
                    }
                  }}
                >
                  {faqsByCategory[category].map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      value={`faq-${faq.id}`}
                      className="bg-card border border-border rounded-md px-4 sm:px-6 data-[state=open]:ring-2 data-[state=open]:ring-primary/20 transition-all"
                      data-testid={`accordion-item-${faq.id}`}
                    >
                      <AccordionTrigger 
                        className="hover:no-underline py-5 text-left font-heading font-semibold text-foreground"
                        data-testid={`accordion-trigger-${faq.id}`}
                      >
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent 
                        className="text-muted-foreground leading-relaxed pb-5"
                        data-testid={`accordion-content-${faq.id}`}
                      >
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Still have questions?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              data-testid="link-contact-from-faq"
            >
              Contact us for personalized assistance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

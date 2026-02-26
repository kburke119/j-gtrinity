import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Users, Heart, Award } from "lucide-react";
import { trackPDFDownload } from "@/lib/analytics";

const positions = [
  {
    title: "Home Health Aide (HHA)",
    description: "Provide compassionate care and support to clients in their homes.",
  },
  {
    title: "Certified Nursing Assistant (CNA)",
    description: "Assist with daily living activities and basic medical care.",
  },
  {
    title: "Licensed Practical Nurse (LPN)",
    description: "Deliver professional nursing care and medication administration.",
  },
  {
    title: "Direct Support Professional (DSP)",
    description: "Support individuals with developmental disabilities to achieve independence and community integration.",
  },
];

const benefits = [
  {
    icon: Heart,
    title: "Meaningful Work",
    description: "Make a real difference in people's lives every day",
  },
  {
    icon: Users,
    title: "Supportive Team",
    description: "Join a compassionate and professional team",
  },
  {
    icon: Award,
    title: "Growth Opportunities",
    description: "Advance your career with ongoing training",
  },
];

export function EmploymentSection() {
  const handleDownloadApplication = () => {
    trackPDFDownload();
    window.open(
      "https://img1.wsimg.com/blobby/go/13bbcd49-bd40-4a51-b7ec-705bc9ea76a3/downloads/b0431fa5-740b-4fe8-99d8-c4a8905ece6f/J%26G%20Trinity%20Care%20Application.pdf?ver=1759084189903",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="employment" className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 tracking-tight">
              Join Our <span className="text-primary">Team</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're looking for compassionate professionals who share our commitment to providing exceptional home health care. Join us in making a difference.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-6 text-center hover-elevate"
                data-testid={`card-benefit-${index}`}
              >
                <div className="bg-primary/10 p-4 rounded-xl inline-flex mb-4">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 p-4 sm:p-6 md:p-12 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-6 md:gap-12">
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl text-foreground mb-6 tracking-tight">
                  Available Positions
                </h3>
                <div className="space-y-4">
                  {positions.map((position, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-background/60 rounded-lg"
                      data-testid={`position-${index}`}
                    >
                      <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-foreground mb-1">
                          {position.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {position.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center min-w-0">
                <div className="bg-background rounded-xl p-6 sm:p-8 shadow-lg">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-foreground mb-4 tracking-tight">
                    Ready to Apply?
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Download and complete our employment application. We're excited to learn more about you and how you can contribute to our mission of compassionate care.
                  </p>
                  <Button
                    size="lg"
                    className="w-full font-heading font-semibold tracking-wide"
                    asChild
                  >
                    <a
                      href="https://img1.wsimg.com/blobby/go/13bbcd49-bd40-4a51-b7ec-705bc9ea76a3/downloads/b0431fa5-740b-4fe8-99d8-c4a8905ece6f/J%26G%20Trinity%20Care%20Application.pdf?ver=1759084189903"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleDownloadApplication}
                      data-testid="button-download-application"
                    >
                      <FileText className="w-5 h-5 mr-2" />
                      Download Application (PDF)
                    </a>
                  </Button>
                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    Opens in a new tab
                  </p>
                </div>

                <div className="mt-8 p-6 bg-background/60 rounded-lg">
                  <h4 className="font-heading font-semibold text-foreground mb-3">
                    What We Look For:
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Compassionate and patient demeanor
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Relevant certifications and experience
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Strong communication skills
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Commitment to professional excellence
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

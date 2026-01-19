import { Link } from "react-router-dom";
import { UserPlus, Search, CalendarCheck, Video, ArrowRight, CheckCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const steps = [
  {
    step: 1,
    icon: UserPlus,
    title: "Create Your Free Account",
    description: "Sign up in seconds and set up your profile. List the skills you can teach and the ones you want to learn. It's completely free to get started.",
    features: [
      "Quick signup with email",
      "Add your expertise and interests",
      "Set your availability preferences",
    ],
  },
  {
    step: 2,
    icon: Search,
    title: "Discover Skills & Teachers",
    description: "Browse our extensive catalog of skills across various categories. Filter by topic, rating, availability, and more to find the perfect match.",
    features: [
      "500+ skills available",
      "Verified teacher profiles",
      "Read reviews from past learners",
    ],
  },
  {
    step: 3,
    icon: CalendarCheck,
    title: "Book Your Session",
    description: "Find a time that works for both you and your teacher. Our smart scheduling system makes it easy to coordinate across time zones.",
    features: [
      "Flexible scheduling options",
      "Automatic time zone conversion",
      "Calendar integration",
    ],
  },
  {
    step: 4,
    icon: Video,
    title: "Learn via Live Video",
    description: "Join your session through Google Meet integration. Get real-time feedback, ask questions, and build a genuine connection with your teacher.",
    features: [
      "Seamless Google Meet integration",
      "Screen sharing capabilities",
      "Session recordings (optional)",
    ],
  },
];

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="py-16 bg-gradient-subtle">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              How <span className="text-gradient-primary">SkillSwap</span> Works
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Our platform makes it simple to connect, learn, and teach. Here's everything you need to know to get started on your learning journey.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/register">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Steps */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="space-y-24">
              {steps.map((item, index) => (
                <div
                  key={item.step}
                  className={`flex flex-col lg:flex-row items-center gap-12 ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                      Step {item.step}
                    </div>
                    <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                      {item.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6">
                      {item.description}
                    </p>
                    <ul className="space-y-3">
                      {item.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-success" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className="flex-1 flex justify-center">
                    <div className="relative">
                      <div className="w-64 h-64 rounded-3xl bg-gradient-primary flex items-center justify-center shadow-glow">
                        <item.icon className="w-24 h-24 text-primary-foreground" />
                      </div>
                      <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl bg-gradient-accent flex items-center justify-center shadow-lg">
                        <span className="text-3xl font-bold text-accent-foreground">{item.step}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of learners and teachers on SkillSwap Hub. Create your free account and start your learning journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/register">
                  Create Free Account
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/skills">
                  Browse Skills
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HowItWorks;

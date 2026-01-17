import { UserPlus, Search, CalendarCheck, Video } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: UserPlus,
    title: "Create Your Profile",
    description: "Sign up and list the skills you can teach and the ones you want to learn.",
  },
  {
    step: 2,
    icon: Search,
    title: "Find Skills & Sessions",
    description: "Browse available skills and find sessions that match your learning goals.",
  },
  {
    step: 3,
    icon: CalendarCheck,
    title: "Book a Session",
    description: "Choose a time that works for you and book your learning session.",
  },
  {
    step: 4,
    icon: Video,
    title: "Learn via Google Meet",
    description: "Join your live video session and start learning from real experts.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How <span className="text-gradient-primary">SkillSwap</span> Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Get started in minutes. Our simple process makes learning and teaching easy.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent transform -translate-y-1/2" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, index) => (
              <div
                key={item.step}
                className="relative text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step Number */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                    <item.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center shadow-md">
                    {item.step}
                  </span>
                </div>
                
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

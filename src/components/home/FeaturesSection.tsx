import { Video, Calendar, Star, Shield, Globe, Zap } from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Live Video Sessions",
    description: "Connect face-to-face through seamless Google Meet integration. Learn in real-time with instant feedback.",
    gradient: "bg-gradient-primary",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Book sessions that fit your schedule. Choose from available time slots or request custom times.",
    gradient: "bg-gradient-accent",
  },
  {
    icon: Star,
    title: "Skill Verification",
    description: "Rate and review sessions. Build your reputation as a skilled teacher or dedicated learner.",
    gradient: "bg-gradient-primary",
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description: "Your data is protected with enterprise-grade security. Learn and teach with peace of mind.",
    gradient: "bg-gradient-accent",
  },
  {
    icon: Globe,
    title: "Global Community",
    description: "Connect with learners and teachers from around the world. Exchange diverse perspectives.",
    gradient: "bg-gradient-primary",
  },
  {
    icon: Zap,
    title: "Micro-Learning",
    description: "Short, focused sessions designed for busy schedules. Maximum learning in minimum time.",
    gradient: "bg-gradient-accent",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything You Need to
            <span className="text-gradient-primary"> Learn & Teach</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our platform provides all the tools you need for effective skill exchange and personal growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

import { Link } from "react-router-dom";
import { Code, Palette, Music, Languages, Camera, Briefcase, Heart, BookOpen } from "lucide-react";

const categories = [
  { icon: Code, name: "Programming", count: 120, color: "bg-blue-500" },
  { icon: Palette, name: "Design", count: 85, color: "bg-pink-500" },
  { icon: Music, name: "Music", count: 64, color: "bg-purple-500" },
  { icon: Languages, name: "Languages", count: 95, color: "bg-green-500" },
  { icon: Camera, name: "Photography", count: 52, color: "bg-orange-500" },
  { icon: Briefcase, name: "Business", count: 78, color: "bg-indigo-500" },
  { icon: Heart, name: "Wellness", count: 43, color: "bg-red-500" },
  { icon: BookOpen, name: "Academic", count: 67, color: "bg-teal-500" },
];

const CategoriesSection = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Explore by <span className="text-gradient-primary">Category</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover skills across various domains. Find what interests you or share your expertise.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={`/skills?category=${category.name.toLowerCase()}`}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-in-up text-center"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.count} skills
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

import { useState } from "react";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SkillCard from "@/components/skills/SkillCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data for skills
const mockSkills = [
  {
    id: "1",
    title: "React & TypeScript Fundamentals",
    description: "Learn the basics of building modern web applications with React and TypeScript. Perfect for beginners.",
    category: "Programming",
    teacherName: "Alex Johnson",
    rating: 4.9,
    sessionCount: 45,
    duration: "60 min",
  },
  {
    id: "2",
    title: "UI/UX Design Principles",
    description: "Master the fundamentals of user interface and experience design. Create beautiful and functional designs.",
    category: "Design",
    teacherName: "Sarah Chen",
    rating: 4.8,
    sessionCount: 32,
    duration: "45 min",
  },
  {
    id: "3",
    title: "Spanish Conversation Practice",
    description: "Improve your Spanish speaking skills through natural conversation practice with a native speaker.",
    category: "Languages",
    teacherName: "Maria Garcia",
    rating: 4.7,
    sessionCount: 67,
    duration: "30 min",
  },
  {
    id: "4",
    title: "Guitar for Beginners",
    description: "Start your musical journey with guitar basics. Learn chords, strumming patterns, and simple songs.",
    category: "Music",
    teacherName: "David Lee",
    rating: 4.9,
    sessionCount: 28,
    duration: "45 min",
  },
  {
    id: "5",
    title: "Digital Photography Essentials",
    description: "Learn camera settings, composition, and editing techniques to take stunning photographs.",
    category: "Photography",
    teacherName: "Emma Wilson",
    rating: 4.6,
    sessionCount: 41,
    duration: "60 min",
  },
  {
    id: "6",
    title: "Python for Data Science",
    description: "Introduction to Python programming with a focus on data analysis and visualization.",
    category: "Programming",
    teacherName: "Michael Brown",
    rating: 4.8,
    sessionCount: 53,
    duration: "60 min",
  },
];

const categories = ["All", "Programming", "Design", "Music", "Languages", "Photography", "Business"];

const Skills = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills = mockSkills.filter((skill) => {
    const matchesSearch = skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Discover <span className="text-gradient-primary">Skills</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Browse our collection of skills taught by passionate teachers. Find what you want to learn.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg rounded-2xl border-2 border-border focus:border-primary bg-card"
              />
              <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "secondary"}
                className={`px-4 py-2 text-sm cursor-pointer transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "hover:bg-secondary/80"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Skills Grid */}
          {filteredSkills.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSkills.map((skill, index) => (
                <div
                  key={skill.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <SkillCard {...skill} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No skills found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Skills;

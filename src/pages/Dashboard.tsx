import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Calendar, 
  Users, 
  TrendingUp, 
  Clock, 
  Video,
  Plus,
  ArrowRight,
  Star
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  // Mock data
  const upcomingSessions = [
    {
      id: "1",
      skillTitle: "React Fundamentals",
      teacherName: "Alex Johnson",
      date: "Today, 3:00 PM",
      type: "learning",
    },
    {
      id: "2",
      skillTitle: "Spanish Conversation",
      studentName: "John Smith",
      date: "Tomorrow, 10:00 AM",
      type: "teaching",
    },
    {
      id: "3",
      skillTitle: "UI/UX Design",
      teacherName: "Sarah Chen",
      date: "Wed, 2:00 PM",
      type: "learning",
    },
  ];

  const stats = [
    { label: "Sessions Completed", value: "12", icon: Video, color: "bg-primary" },
    { label: "Skills Learning", value: "3", icon: BookOpen, color: "bg-accent" },
    { label: "Skills Teaching", value: "2", icon: Users, color: "bg-success" },
    { label: "Average Rating", value: "4.8", icon: Star, color: "bg-warning" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Welcome back! 👋
            </h1>
            <p className="text-muted-foreground">
              Here's what's happening with your learning journey.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <Card key={stat.label} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Upcoming Sessions */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-display text-xl">Upcoming Sessions</CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/my-sessions">
                      View All
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingSessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          session.type === "learning" ? "bg-gradient-primary" : "bg-gradient-accent"
                        }`}>
                          {session.type === "learning" ? (
                            <BookOpen className="w-6 h-6 text-primary-foreground" />
                          ) : (
                            <Users className="w-6 h-6 text-accent-foreground" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{session.skillTitle}</h4>
                          <p className="text-sm text-muted-foreground">
                            {session.type === "learning" 
                              ? `with ${session.teacherName}`
                              : `teaching ${session.studentName}`
                            }
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            {session.date}
                          </div>
                          <Badge variant={session.type === "learning" ? "default" : "secondary"} className="mt-1">
                            {session.type === "learning" ? "Learning" : "Teaching"}
                          </Badge>
                        </div>
                        <Button variant="default" size="sm">
                          <Video className="w-4 h-4 mr-2" />
                          Join
                        </Button>
                      </div>
                    </div>
                  ))}

                  {upcomingSessions.length === 0 && (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No upcoming sessions</p>
                      <Button variant="default" className="mt-4" asChild>
                        <Link to="/skills">Browse Skills</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-xl">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="default" className="w-full justify-start" asChild>
                    <Link to="/skills">
                      <BookOpen className="w-5 h-5 mr-3" />
                      Browse Skills
                    </Link>
                  </Button>
                  <Button variant="secondary" className="w-full justify-start" asChild>
                    <Link to="/teach">
                      <Plus className="w-5 h-5 mr-3" />
                      Create a Skill
                    </Link>
                  </Button>
                  <Button variant="secondary" className="w-full justify-start" asChild>
                    <Link to="/bookings">
                      <Calendar className="w-5 h-5 mr-3" />
                      Manage Bookings
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-xl">Your Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Sessions this month</span>
                        <span className="text-sm font-medium text-foreground">8/10</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full w-4/5 bg-gradient-primary rounded-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Profile completion</span>
                        <span className="text-sm font-medium text-foreground">75%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-accent rounded-full" />
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <Link to="/profile">
                      Complete Profile
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

import { Link } from "react-router-dom";
import { Clock, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SkillCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  teacherName: string;
  teacherAvatar?: string;
  rating: number;
  sessionCount: number;
  duration: string;
}

const SkillCard = ({
  id,
  title,
  description,
  category,
  teacherName,
  teacherAvatar,
  rating,
  sessionCount,
  duration,
}: SkillCardProps) => {
  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300 hover-lift">
      {/* Card Header with gradient */}
      <div className="h-32 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAtMTZjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bS0xNiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMC0xNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
        <Badge className="absolute top-4 left-4 bg-primary-foreground/20 text-primary-foreground border-0 backdrop-blur-sm">
          {category}
        </Badge>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 line-clamp-1">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Teacher Info */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
            {teacherAvatar ? (
              <img src={teacherAvatar} alt={teacherName} className="w-full h-full rounded-full object-cover" />
            ) : (
              teacherName.charAt(0).toUpperCase()
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{teacherName}</p>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-warning fill-warning" />
              <span className="text-xs text-muted-foreground">{rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{sessionCount} sessions</span>
          </div>
        </div>

        {/* Action Button */}
        <Button variant="default" className="w-full" asChild>
          <Link to={`/skill/${id}`}>View Details</Link>
        </Button>
      </div>
    </div>
  );
};

export default SkillCard;

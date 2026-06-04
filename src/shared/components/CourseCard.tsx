import { Link } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, BookOpen, ThumbsUp } from "lucide-react";
import { type CourseFlag } from "@/shared/types/course";
import { CourseFlagBadge } from "@/shared/components/CourseFlagBadge";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  lessons: number;
  level: "Iniciante" | "Intermediário" | "Avançado";
  progress?: number;
  flag?: CourseFlag;
  likes?: number;
}

export const CourseCard = ({
                             id,
                             title,
                             description,
                             image,
                             duration,
                             lessons,
                             level,
                             progress,
                             flag,
                             likes,
                           }: CourseCardProps) => {
  return (
    <Link to={`/course/${id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.svg'; }}
          />
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
            <Badge className="bg-primary text-primary-foreground">
              {level}
            </Badge>
            {flag && <CourseFlagBadge flag={flag} size="sm" />}
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {duration}
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {lessons} aulas
            </div>
            {likes !== undefined && (
              <div className="flex items-center gap-1 ml-auto">
                <ThumbsUp className="w-4 h-4" />
                {likes}
              </div>
            )}
          </div>

          {progress !== undefined && (
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Progresso</span>
                <span className="font-medium text-primary">{progress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-primary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};

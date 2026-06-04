import { Badge } from "@/shared/components/ui/badge";
import { type CourseFlag, FLAG_CONFIG } from "@/shared/types/course";
import { FlaskConical, Users, Award } from "lucide-react";

interface CourseFlagBadgeProps {
  flag: CourseFlag;
  showIcon?: boolean;
  size?: "sm" | "default";
}

const FLAG_ICONS: Record<CourseFlag, typeof FlaskConical> = {
  "experimental": FlaskConical,
  "community-approved": Users,
  "expert-approved": Award,
};

const BADGE_VARIANTS: Record<CourseFlag, "experimental" | "communityApproved" | "expertApproved"> = {
  "experimental": "experimental",
  "community-approved": "communityApproved",
  "expert-approved": "expertApproved",
};

export const CourseFlagBadge = ({ flag, showIcon = true, size = "default" }: CourseFlagBadgeProps) => {
  const config = FLAG_CONFIG[flag];
  const Icon = FLAG_ICONS[flag];
  const variant = BADGE_VARIANTS[flag];

  console.log("config flag", config);
  return (
    <Badge
      variant={variant}
      className={size === "sm" ? "text-[10px] px-1.5 py-0" : "gap-1"}
    >
      {showIcon && <Icon className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />}
      {config.label}
    </Badge>
  );
};

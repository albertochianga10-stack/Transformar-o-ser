import React from "react";
import { 
  Shield, 
  HeartHandshake, 
  Heart, 
  Anchor, 
  MessageSquare, 
  Gift, 
  Compass, 
  Target, 
  Sun, 
  User, 
  BookOpen, 
  Search, 
  Sparkles, 
  Star, 
  Bookmark, 
  ChevronLeft, 
  ArrowRight, 
  Home, 
  Info,
  X
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Shield,
  HeartHandshake,
  Heart,
  Anchor,
  MessageSquare,
  Gift,
  Compass,
  Target,
  Sun,
  User,
  BookOpen,
  Search,
  Sparkles,
  Star,
  Bookmark,
  ChevronLeft,
  ArrowRight,
  Home,
  Info,
  X
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export const LucideIcon: React.FC<LucideIconProps> = React.memo(({ name, className = "", size = 20, strokeWidth = 2 }) => {
  const IconComponent = ICON_MAP[name] || BookOpen;
  return <IconComponent className={className} size={size} strokeWidth={strokeWidth} />;
});

LucideIcon.displayName = "LucideIcon";

import {
  Activity,
  Droplet,
  Dumbbell,
  Flame,
  Flower2,
  Gem,
  Gift,
  Heart,
  Scissors,
  Sparkles,
  Syringe,
  Waves,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  zap: Zap,
  gift: Gift,
  sparkles: Sparkles,
  droplet: Droplet,
  waves: Waves,
  activity: Activity,
  flower: Flower2,
  syringe: Syringe,
  scissors: Scissors,
  dumbbell: Dumbbell,
  heart: Heart,
  wind: Wind,
  gem: Gem,
  flame: Flame,
};

export function getServiceIcon(icon: string): LucideIcon {
  return SERVICE_ICONS[icon] ?? Sparkles;
}

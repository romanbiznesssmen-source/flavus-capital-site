import {
  Buildings,
  ChartLineUp,
  ChatCircle,
  Compass,
  FileText,
  Handshake,
  House,
  Key,
  MapPin,
  Medal,
  Receipt,
  ShieldCheck,
  Stack,
  Tag,
  TrendUp,
} from "@phosphor-icons/react";

export const iconMap = {
  mapPin: MapPin,
  buildings: Buildings,
  handshake: Handshake,
  chat: ChatCircle,
  house: House,
  tag: Tag,
  key: Key,
  chart: ChartLineUp,
  trend: TrendUp,
  receipt: Receipt,
  compass: Compass,
  file: FileText,
  shield: ShieldCheck,
  medal: Medal,
  stack: Stack,
} as const;

export type IconName = keyof typeof iconMap;

export function SiteIcon({
  name,
  className = "h-7 w-7",
  weight = "regular",
}: {
  name: IconName;
  className?: string;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
}) {
  const Comp = iconMap[name];
  return <Comp className={className} weight={weight} aria-hidden />;
}

import { Activity, HeartPulse, Menu, MessageCircleHeart, Stethoscope } from "lucide-react";
import type { ReactNode } from "react";
import { Stage } from "@/components/Stage";

const screens = [
  { href: "/family", label: "Today" },
  { href: "/family/activity", label: "Her week" },
  { href: "/family/chat", label: "Chat with her" },
  { href: "/family/care", label: "Visits and medicine" },
  { href: "/family/alerts", label: "Alerts and SOS" },
  { href: "/family/location", label: "Where she is" },
  { href: "/family/plan", label: "Birth plan" },
  { href: "/family/learn", label: "How to help" },
  { href: "/family/more", label: "Family circle and settings" },
];

const tabs = [
  { href: "/family", label: "Today", icon: <HeartPulse size={22} aria-hidden="true" />, also: ["/family/alerts", "/family/location"] },
  { href: "/family/activity", label: "Her week", icon: <Activity size={22} aria-hidden="true" /> },
  { href: "/family/chat", label: "Chat", icon: <MessageCircleHeart size={22} aria-hidden="true" /> },
  { href: "/family/care", label: "Care", icon: <Stethoscope size={22} aria-hidden="true" /> },
  { href: "/family/more", label: "More", icon: <Menu size={22} aria-hidden="true" />, also: ["/family/plan", "/family/learn"] },
];

const others = [
  { href: "/mother", label: "Mother app" },
  { href: "/doctor", label: "Doctor dashboard" },
  { href: "/", label: "Start page" },
];

export default function FamilyLayout({ children }: { children: ReactNode }) {
  return (
    <Stage root="/family" title="Family app" blurb="Tanvir, Nusrat's husband, works in Dubai. This is the app on his phone." screens={screens} tabs={tabs} others={others}>
      {children}
    </Stage>
  );
}
